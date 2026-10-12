//
//  TextBundle.swift
//  BirchEditor
//

import Foundation

/// A textbundle.org package holding TaskPaper text: info.json + text.taskpaper +
/// assets/. Foreign info.json keys and package members are preserved, and the
/// assets wrapper is reused so unchanged assets aren't rewritten.
struct TextBundle {
    enum TextBundleError: Error {
        case notDirectory
        case missingTextFile
    }

    static let typeIdentifier = "com.taskpaper.bundle"
    static let pathExtension = "taskpaperd"
    static let contentTypeIdentifier = "com.taskpaper.text"
    static let textFileName = "text.taskpaper"

    static func isBundleType(_ typeName: String?) -> Bool {
        typeName == typeIdentifier
    }

    var infoJSON: [String: Any]
    var textData: Data
    var assetsWrapper: FileWrapper?

    /// Unmodeled package members, carried through untouched so saves don't delete them.
    var foreignWrappers: [String: FileWrapper]

    init(fileWrapper: FileWrapper) throws {
        guard fileWrapper.isDirectory, let children = fileWrapper.fileWrappers else {
            throw TextBundleError.notDirectory
        }

        if let data = children["info.json"]?.regularFileContents,
           let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any] {
            infoJSON = json
        } else {
            infoJSON = [:]
        }

        // The spec says lowercase "text.*"; accept any case.
        guard
            let wrapper = children.first(where: { Self.isTextFile(name: $0.key, wrapper: $0.value) })?.value,
            let data = wrapper.regularFileContents
        else {
            throw TextBundleError.missingTextFile
        }

        textData = data
        assetsWrapper = children["assets"]
        foreignWrappers = children.filter { name, wrapper in
            name != "info.json" && name != "assets" && !Self.isTextFile(name: name, wrapper: wrapper)
        }
    }

    init(textData: Data = Data()) {
        infoJSON = [:]
        self.textData = textData
        assetsWrapper = nil
        foreignWrappers = [:]
    }

    private static func isTextFile(name: String, wrapper: FileWrapper) -> Bool {
        wrapper.isRegularFile && (name as NSString).deletingPathExtension.lowercased() == "text"
    }

    /// Reads the text file of the package on disk, for comparing against `textData`.
    static func readTextData(atPackageURL url: URL) throws -> Data {
        let children = try FileManager.default.contentsOfDirectory(at: url, includingPropertiesForKeys: nil)
        guard let textURL = children.first(where: { $0.deletingPathExtension().lastPathComponent.lowercased() == "text" }) else {
            throw TextBundleError.missingTextFile
        }
        return try Data(contentsOf: textURL)
    }

    /// Reuses the assets wrapper and carries foreign members.
    func fileWrapper(replacingTextData newTextData: Data, creatorIdentifier: String) throws -> FileWrapper {
        var info = infoJSON
        info["version"] = 2
        info["type"] = Self.contentTypeIdentifier
        info["creatorIdentifier"] = creatorIdentifier

        let infoData = try JSONSerialization.data(withJSONObject: info, options: [.sortedKeys, .prettyPrinted])

        // Foreign members first, so TaskPaper's own entries win on name collisions.
        var children = foreignWrappers
        children["info.json"] = FileWrapper(regularFileWithContents: infoData)
        children[Self.textFileName] = FileWrapper(regularFileWithContents: newTextData)
        if let assetsWrapper {
            children["assets"] = assetsWrapper
        }

        return FileWrapper(directoryWithFileWrappers: children)
    }

    // MARK: - Assets

    /// Adds a file or directory wrapper; returns its document-relative path ("assets/photo.png").
    mutating func addAsset(preferredName: String, fileWrapper: FileWrapper) -> String {
        let assetsWrapper = assetsWrapper ?? FileWrapper(directoryWithFileWrappers: [:])
        self.assetsWrapper = assetsWrapper

        let name = Self.uniqueAssetName(
            Self.sanitizedAssetName(preferredName),
            existing: Set((assetsWrapper.fileWrappers ?? [:]).keys.map { $0.lowercased() })
        )

        // A wrapper read from disk keeps its filename, and a save would then
        // write the package's own file of that name in place of its contents.
        fileWrapper.filename = nil
        fileWrapper.preferredFilename = name
        return "assets/" + assetsWrapper.addFileWrapper(fileWrapper)
    }

    func containsAsset(named name: String) -> Bool {
        assetsWrapper?.fileWrappers?[name] != nil
    }

    /// Renames an asset, keeping its extension when the new name has none.
    /// Returns the new file name, or nil when there's no such asset.
    mutating func renameAsset(named name: String, preferredName: String) -> String? {
        guard let assetsWrapper, let wrapper = assetsWrapper.fileWrappers?[name] else {
            return nil
        }

        var preferredName = preferredName
        let originalExtension = (name as NSString).pathExtension
        if (preferredName as NSString).pathExtension.isEmpty, !originalExtension.isEmpty {
            preferredName += "." + originalExtension
        }

        let newName = Self.uniqueAssetName(
            Self.sanitizedAssetName(preferredName),
            existing: Set((assetsWrapper.fileWrappers ?? [:]).keys.filter { $0 != name }.map { $0.lowercased() })
        )
        guard newName != name else {
            return name
        }

        assetsWrapper.removeFileWrapper(wrapper)
        wrapper.preferredFilename = newName
        return assetsWrapper.addFileWrapper(wrapper)
    }

    /// Returns false when there's no such asset.
    mutating func removeAsset(named name: String) -> Bool {
        guard let assetsWrapper, let wrapper = assetsWrapper.fileWrappers?[name] else {
            return false
        }
        assetsWrapper.removeFileWrapper(wrapper)
        return true
    }

    // MARK: - Links

    /// The TaskPaper path link text for an asset; spaces must be escaped to stay in the link.
    static func linkPath(forAssetName name: String) -> String {
        "./assets/" + name.replacingOccurrences(of: " ", with: "\\ ")
    }

    /// Ranges of whole path links equal to `path`: ones that start the text or
    /// follow whitespace, and end the text or precede whitespace.
    static func linkRanges(in text: String, path: String) -> [NSRange] {
        let string = text as NSString
        var ranges: [NSRange] = []
        var searchLocation = 0
        while searchLocation < string.length {
            let found = string.range(of: path, options: .literal, range: NSRange(location: searchLocation, length: string.length - searchLocation))
            if found.location == NSNotFound {
                break
            }
            let end = NSMaxRange(found)
            let startsLink = found.location == 0 || isWhitespace(string.character(at: found.location - 1))
            let endsLink = end == string.length || isWhitespace(string.character(at: end))
            if startsLink, endsLink {
                ranges.append(found)
            }
            searchLocation = end
        }
        return ranges
    }

    /// Replaces whole path links by `renames` (old path to new) all at once,
    /// so one rename's result is never renamed again.
    static func replacingLinks(in text: String, renames: [String: String]) -> String {
        var replacements: [(range: NSRange, path: String)] = []
        for (oldPath, newPath) in renames {
            replacements += linkRanges(in: text, path: oldPath).map { ($0, newPath) }
        }
        let result = NSMutableString(string: text)
        for each in replacements.sorted(by: { $0.range.location > $1.range.location }) {
            result.replaceCharacters(in: each.range, with: each.path)
        }
        return result as String
    }

    /// An item path matching items that link to `path`, for filtering the outline.
    static func itemPath(matchingLinksTo path: String) -> String {
        // Escape for a JavaScript regex, then for an item path quoted string.
        var pattern = ""
        for character in path {
            if ".*+?^${}()|[]\\/".contains(character) {
                pattern.append("\\")
            }
            pattern.append(character)
        }
        pattern = "(^|\\s)" + pattern + "(\\s|$)"
        let quoted = pattern.replacingOccurrences(of: "\\", with: "\\\\").replacingOccurrences(of: "\"", with: "\\\"")
        return "@text matches \"\(quoted)\""
    }

    private static func isWhitespace(_ character: unichar) -> Bool {
        UnicodeScalar(character).map { CharacterSet.whitespacesAndNewlines.contains($0) } ?? false
    }

    /// Lowercased with separators, whitespace and `%#?` replaced, so the path is a
    /// single TaskPaper path link and byte-for-byte its asset's filename.
    static func sanitizedAssetName(_ preferredName: String) -> String {
        var name = preferredName.lowercased()
        for character in ["/", ":", "%", "#", "?"] {
            name = name.replacingOccurrences(of: character, with: "-")
        }
        name = name.split(whereSeparator: \.isWhitespace).joined(separator: "-")
        while name.contains("--") {
            name = name.replacingOccurrences(of: "--", with: "-")
        }
        if name.isEmpty || name.hasPrefix(".") {
            name = "asset" + name
        }
        return name
    }

    static func uniqueAssetName(_ name: String, existing: Set<String>) -> String {
        guard existing.contains(name) else {
            return name
        }
        let base = (name as NSString).deletingPathExtension
        let ext = (name as NSString).pathExtension
        var counter = 2
        while true {
            let candidate = ext.isEmpty ? "\(base)-\(counter)" : "\(base)-\(counter).\(ext)"
            if !existing.contains(candidate) {
                return candidate
            }
            counter += 1
        }
    }
}
