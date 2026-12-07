//
//  AttachmentPreviews.swift
//  BirchEditor
//

#if os(macOS)
import AppKit
#else
import UIKit
#endif
import QuickLookThumbnailing

// Attachment previews draw in a gap reserved below an item's last line. The
// item's text is untouched: paragraph spacing makes the room, and the
// layout manager draws into it.

public let BShowAttachmentPreviews = "BShowAttachmentPreviews"

extension NSAttributedString.Key {
    /// The attachment files an item previews, on the item's whole range.
    static let attachmentPreviewURLs = NSAttributedString.Key("AttachmentPreviewURLs")
    /// The part of the item's paragraph spacing that's the preview gap.
    static let attachmentPreviewGap = NSAttributedString.Key("AttachmentPreviewGap")
}

public enum AttachmentPreview {
    /// Fixed, so a thumbnail arriving never changes layout.
    static let height: CGFloat = 64
    static let padding: CGFloat = 6
    static let spacing: CGFloat = 8
    /// Widest box, as a multiple of the height.
    static let maxAspect: CGFloat = 3

    static var gapHeight: CGFloat {
        height + padding * 2
    }
}

/// Quick Look thumbnails at the preview height, generated in the background
/// and regenerated when their file's modification date changes.
@MainActor
public final class AttachmentThumbnails {
    static let shared = AttachmentThumbnails()
    /// Previews should redraw: a thumbnail loaded, or attachment files may have changed.
    static let didChangeNotification = Notification.Name("AttachmentThumbnailsDidChange")

    private final class Thumbnail {
        /// Nil when Quick Look couldn't make one.
        let image: PlatformImage?
        let modificationDate: Date?

        init(image: PlatformImage?, modificationDate: Date?) {
            self.image = image
            self.modificationDate = modificationDate
        }
    }

    private let thumbnails = NSCache<NSURL, Thumbnail>()
    private var pending: Set<URL> = []

    /// Nil until the thumbnail loads, or when Quick Look can't make one. A
    /// changed file keeps its old thumbnail until the new one loads.
    func image(for url: URL) -> PlatformImage? {
        let modificationDate = Self.modificationDate(of: url)
        let cached = thumbnails.object(forKey: url as NSURL)
        if let cached, cached.modificationDate == modificationDate {
            return cached.image
        }
        if !pending.contains(url) {
            generate(url, modificationDate: modificationDate)
        }
        return cached?.image
    }

    // Not URL.resourceValues, which caches values on the URL instance.
    private static func modificationDate(of url: URL) -> Date? {
        (try? FileManager.default.attributesOfItem(atPath: url.path))?[.modificationDate] as? Date
    }

    private func generate(_ url: URL, modificationDate: Date?) {
        pending.insert(url)
        let height = AttachmentPreview.height
        let request = QLThumbnailGenerator.Request(
            fileAt: url,
            size: CGSize(width: height * AttachmentPreview.maxAspect, height: height),
            scale: Self.displayScale,
            representationTypes: .thumbnail
        )
        QLThumbnailGenerator.shared.generateBestRepresentation(for: request) { representation, _ in
            #if os(macOS)
            let image = representation?.nsImage
            #else
            let image = representation?.uiImage
            #endif
            DispatchQueue.main.async {
                MainActor.assumeIsolated {
                    let shared = AttachmentThumbnails.shared
                    shared.pending.remove(url)
                    shared.thumbnails.setObject(Thumbnail(image: image, modificationDate: modificationDate), forKey: url as NSURL)
                    AttachmentThumbnails.setNeedsDisplay()
                }
            }
        }
    }

    private static var displayScale: CGFloat {
        #if os(macOS)
        NSScreen.main?.backingScaleFactor ?? 2
        #else
        UITraitCollection.current.displayScale
        #endif
    }

    /// Redraws previews, which checks their files for changes.
    public static func setNeedsDisplay() {
        NotificationCenter.default.post(name: didChangeNotification, object: nil)
    }
}

extension OutlineEditorLayoutManager {
    /// Preview boxes for the items in `characterRange`, in text container
    /// coordinates, with the thumbnails that have loaded.
    public func attachmentPreviewBoxes(in characterRange: NSRange) -> [(url: URL, rect: CGRect, image: PlatformImage?)] {
        guard let textStorage = textStorage as? OutlineEditorTextStorage, characterRange.location < textStorage.length else {
            return []
        }
        var boxes: [(url: URL, rect: CGRect, image: PlatformImage?)] = []
        textStorage.enumerateParagraphRanges(in: textStorage.paragraphRange(for: characterRange)) { [self] itemRange, _ in
            guard let urls = textStorage.attribute(.attachmentPreviewURLs, at: itemRange.location, effectiveRange: nil) as? [URL], !urls.isEmpty else {
                return
            }
            let firstGlyph = glyphIndexForCharacter(at: itemRange.location)
            let lastGlyph = glyphIndexForCharacter(at: NSMaxRange(itemRange) - 1)
            // Line up with the text after a task's bullet, like its wrapped lines.
            let isTask = textStorage.storageItemAtIndex(itemRange.location)?.type == "task"
            let textStartGlyph = isTask && itemRange.length > 2 ? firstGlyph + 2 : firstGlyph
            var x = lineFragmentRect(forGlyphAt: firstGlyph, effectiveRange: nil).minX + location(forGlyphAt: textStartGlyph).x
            let y = lineFragmentUsedRect(forGlyphAt: lastGlyph, effectiveRange: nil).maxY + AttachmentPreview.padding
            let height = AttachmentPreview.height
            for url in urls {
                let image = AttachmentThumbnails.shared.image(for: url)
                let width = image.map { min(height * $0.size.width / max($0.size.height, 1), height * AttachmentPreview.maxAspect) } ?? height
                boxes.append((url, CGRect(x: x, y: y, width: width, height: height), image))
                x += width + AttachmentPreview.spacing
            }
        }
        return boxes
    }

    func drawAttachmentPreviews(in characterRange: NSRange, at origin: CGPoint) {
        for box in attachmentPreviewBoxes(in: characterRange) {
            let rect = box.rect.rectByTranslating(origin)
            #if os(macOS)
            let outline = NSBezierPath(roundedRect: rect, xRadius: 6, yRadius: 6)
            if let image = box.image {
                NSGraphicsContext.saveGraphicsState()
                outline.addClip()
                image.draw(in: rect, from: .zero, operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)
                NSGraphicsContext.restoreGraphicsState()
                NSColor.separatorColor.setStroke()
                NSBezierPath(roundedRect: rect.insetBy(dx: 0.5, dy: 0.5), xRadius: 6, yRadius: 6).stroke()
            } else {
                NSColor.quaternaryLabelColor.setFill()
                outline.fill()
                let name = box.url.lastPathComponent as NSString
                let attributes: [NSAttributedString.Key: Any] = [.font: NSFont.systemFont(ofSize: 11), .foregroundColor: NSColor.secondaryLabelColor]
                let size = name.size(withAttributes: attributes)
                let nameRect = CGRect(x: rect.minX + 6, y: rect.midY - size.height / 2, width: rect.width - 12, height: size.height)
                name.draw(with: nameRect, options: [.usesLineFragmentOrigin, .truncatesLastVisibleLine], attributes: attributes)
            }
            #else
            let outline = UIBezierPath(roundedRect: rect, cornerRadius: 6)
            if let image = box.image {
                let context = UIGraphicsGetCurrentContext()
                context?.saveGState()
                outline.addClip()
                image.draw(in: rect)
                context?.restoreGState()
                UIColor.separator.setStroke()
                UIBezierPath(roundedRect: rect.insetBy(dx: 0.5, dy: 0.5), cornerRadius: 6).stroke()
            } else {
                UIColor.quaternaryLabel.setFill()
                outline.fill()
                let name = box.url.lastPathComponent as NSString
                let attributes: [NSAttributedString.Key: Any] = [.font: UIFont.systemFont(ofSize: 11), .foregroundColor: UIColor.secondaryLabel]
                let size = name.size(withAttributes: attributes)
                let nameRect = CGRect(x: rect.minX + 6, y: rect.midY - size.height / 2, width: rect.width - 12, height: size.height)
                name.draw(with: nameRect, options: [.usesLineFragmentOrigin, .truncatesLastVisibleLine], attributes: attributes, context: nil)
            }
            #endif
        }
    }
}

extension OutlineEditorTextStorage {
    /// Adds the preview gap to an item that links to attachment files.
    func reserveAttachmentPreviews(in itemRange: NSRange) {
        guard let attachmentURLForLink, UserDefaults.standard.bool(forKey: BShowAttachmentPreviews) else {
            return
        }
        var urls: [URL] = []
        backingStorage.enumerateAttribute(.link, in: itemRange) { value, _, _ in
            if let url = attachmentURLForLink(value), !urls.contains(url) {
                urls.append(url)
            }
        }
        guard !urls.isEmpty else {
            return
        }
        let gap = AttachmentPreview.gapHeight
        let style = (backingStorage.attribute(.paragraphStyle, at: itemRange.location, effectiveRange: nil) as? NSParagraphStyle)?.mutableCopy() as? NSMutableParagraphStyle ?? NSMutableParagraphStyle()
        style.paragraphSpacing += gap
        backingStorage.addAttributes([.paragraphStyle: style, .attachmentPreviewURLs: urls, .attachmentPreviewGap: gap], range: itemRange)
    }
}
