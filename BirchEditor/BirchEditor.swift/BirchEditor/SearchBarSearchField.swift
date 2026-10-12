@MainActor
protocol FirstResponderDelegate {
    func controlDidBecomeFirstResponder(_ sender: NSControl)
    func controlDidResignFirstResponder(_ sender: NSControl)
}

class SearchBarSearchField: NSSearchField {
    // Called when the window's first responder changes, for tracking whether
    // the field is being edited. NSTextField hands focus to its field editor,
    // so become/resignFirstResponder can't tell when editing ends.
    var firstResponderDidChange: (() -> Void)?
    private var firstResponderObservation: NSKeyValueObservation?

    override func viewDidMoveToWindow() {
        super.viewDidMoveToWindow()
        firstResponderObservation = window?.observe(\.firstResponder) { [weak self] _, _ in
            MainActor.assumeIsolated {
                self?.firstResponderDidChange?()
            }
        }
    }

    override func becomeFirstResponder() -> Bool {
        let didBecomeFirstResponder = super.becomeFirstResponder()
        if didBecomeFirstResponder {
            (delegate as? FirstResponderDelegate)?.controlDidBecomeFirstResponder(self)
        }
        return didBecomeFirstResponder
    }

    override func resignFirstResponder() -> Bool {
        let didResignFirstResponder = super.resignFirstResponder()
        if didResignFirstResponder {
            (delegate as? FirstResponderDelegate)?.controlDidResignFirstResponder(self)
        }
        return didResignFirstResponder
    }
}
