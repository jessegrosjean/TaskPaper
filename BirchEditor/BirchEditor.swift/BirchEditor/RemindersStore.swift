//
//  RemindersStore.swift
//  Birch
//
//  Created by Jesse Grosjean on 10/26/16.
//
//

import BirchEditorCore
import BirchOutline
import EventKit

struct RemindersStoreAccessError: LocalizedError {
    var errorDescription: String? {
        let appName = ProcessInfo.processInfo.processName
        return String(localized: "\(appName) does not have access to Reminders", table: "Reminders", comment: "message text")
    }

    var recoverySuggestion: String? {
        NSLocalizedString("You may grant access through System Preferences > Privacy & Security > Privacy > Reminders.", tableName: "Reminders", comment: "message text")
    }
}

let defaultListText = NSLocalizedString(" (Default List)", tableName: "Reminders", comment: "append to default calendar title text")

@MainActor
enum RemindersStore {
    static let eventStore = EKEventStore()

    static func requestFullAccess() async throws {
        if try await !eventStore.requestFullAccessToReminders() {
            throw RemindersStoreAccessError()
        }
    }

    static func fetchReminderCalendars() async throws -> [EKCalendar] {
        try await requestFullAccess()
        return eventStore.calendars(for: .reminder)
    }

    static func fetchReminders(useDefaultList: Bool = false, allowCompletedReminders: Bool = false) async throws -> [EKReminder] {
        try await requestFullAccess()

        let calendars = useDefaultList ? eventStore.defaultCalendarForNewReminders().map { [$0] } : eventStore.calendars(for: .reminder)
        let predicate = allowCompletedReminders ?
            eventStore.predicateForReminders(in: calendars) :
            eventStore.predicateForIncompleteReminders(withDueDateStarting: nil, ending: nil, calendars: calendars)
        let reminders = await reminders(matching: predicate, in: eventStore)

        let calendar = Calendar.current
        func dueDate(_ reminder: EKReminder) -> Date? {
            var components = reminder.dueDateComponents
            if components?.calendar == nil {
                components?.calendar = calendar
            }
            return components?.date
        }

        return reminders.sorted {
            if $0.isCompleted != $1.isCompleted {
                return $1.isCompleted
            }

            switch (dueDate($0), dueDate($1)) {
            case let (due0?, due1?):
                return due0 < due1
            case (.some, nil):
                return true
            case (nil, .some):
                return false
            case (nil, nil):
                break
            }

            if $0.priority != $1.priority {
                return $0.priority > $1.priority
            }

            return $0.creationDate ?? Date() < $1.creationDate ?? Date()
        }
    }

    // Runs on the caller's actor, but the completion it creates isn't inferred
    // to be main-actor isolated: EventKit calls it on its own queue.
    private nonisolated(nonsending) static func reminders(matching predicate: NSPredicate, in eventStore: EKEventStore) async -> [EKReminder] {
        await withCheckedContinuation { continuation in
            eventStore.fetchReminders(matching: predicate) { reminders in
                // EventKit hands over a fresh array and keeps no reference to it.
                nonisolated(unsafe) let reminders = reminders ?? []
                continuation.resume(returning: reminders)
            }
        }
    }

    static func save(_ remindersToSave: [EKReminder]) throws {
        for each in remindersToSave {
            try eventStore.save(each, commit: false)
        }
        try eventStore.commit()
    }

    static func remove(_ remindersToRemove: [EKReminder]) throws {
        for each in remindersToRemove {
            try eventStore.remove(each, commit: false)
        }
        try eventStore.commit()
    }

    static func createReminder(_ item: ItemType, outline: OutlineType, reminderCalendar: EKCalendar) -> EKReminder {
        let clonedItem = outline.cloneItem(item, deep: false)
        let calendar = Calendar.current
        let reminder = EKReminder(eventStore: eventStore)
        reminder.calendar = reminderCalendar

        clonedItem.setAttribute("data-type", value: "note")

        if let start = clonedItem.attributeForName("data-start", className: "Date") as? Date {
            reminder.startDateComponents = calendar.dateComponents(in: calendar.timeZone, from: start)
            clonedItem.removeAttribute("data-start")
        }

        if let due = clonedItem.attributeForName("data-due", className: "Date") as? Date {
            reminder.dueDateComponents = calendar.dateComponents(in: calendar.timeZone, from: due)
            reminder.alarms = [EKAlarm(absoluteDate: due)]
            clonedItem.removeAttribute("data-due")
        }

        if item.hasAttribute("data-priority") {
            if let priority = clonedItem.attributeForName("data-priority", className: "Number") as? Int {
                reminder.priority = priority
            } else {
                reminder.priority = 1
            }
            clonedItem.removeAttribute("data-priority")
        }

        if item.hasAttribute("data-done") {
            reminder.isCompleted = true
            if let done = clonedItem.attributeForName("data-done", className: "Date") as? Date {
                reminder.completionDate = done
            }
            clonedItem.removeAttribute("data-done")
        }

        if item.firstChild != nil {
            reminder.notes = outline.serializeItems(item.descendants, options: nil)
        }

        reminder.title = clonedItem.body

        return reminder
    }

    static func createItem(_ reminder: EKReminder, outline: OutlineType) -> ItemType {
        let item = outline.createItem(reminder.title.replacingOccurrences(of: "\n", with: " "))

        item.setAttribute("data-type", value: "task")

        if let startDateComponents = reminder.startDateComponents, let start = Calendar.current.date(from: startDateComponents) {
            if startDateComponents != reminder.dueDateComponents {
                item.setAttribute("data-start", value: DateTime.format(dateTime: start, showMillisecondsIfNeeded: false, showSecondsIfNeeded: false))
            }
        }

        if let dueDateComponents = reminder.dueDateComponents, let due = Calendar.current.date(from: dueDateComponents) {
            item.setAttribute("data-due", value: DateTime.format(dateTime: due, showMillisecondsIfNeeded: false, showSecondsIfNeeded: false))
        }

        if reminder.priority != 0 {
            item.setAttribute("data-priority", value: reminder.priority)
        }

        if reminder.isCompleted {
            if let completion = reminder.completionDate {
                item.setAttribute("data-done", value: DateTime.format(dateTime: completion, showMillisecondsIfNeeded: false, showSecondsIfNeeded: false))
            } else {
                item.setAttribute("data-done", value: "")
            }
        }

        if let url = reminder.url {
            item.bodyContent += " \(url.absoluteString)"
        }

        if let notes = reminder.notes {
            if !notes.isEmpty {
                if let items = outline.deserializeItems(notes, options: nil) {
                    item.appendChildren(items)
                }
            }
        }

        return item
    }

    /// Asks the user to pick a reminders list. Returns nil when the palette is
    /// dismissed or there are no lists.
    static func chooseCalendar(_ outlineEditor: OutlineEditorType, placeholder: String, useDefaultList: Bool = false) async throws -> EKCalendar? {
        var calendars = try await fetchReminderCalendars()
        let defaultCalendar = eventStore.defaultCalendarForNewReminders()

        if let defaultCalendar {
            if useDefaultList {
                return defaultCalendar
            }
            if let index = calendars.firstIndex(of: defaultCalendar) {
                calendars.remove(at: index)
                calendars.insert(defaultCalendar, at: 0)
            }
        }

        guard !calendars.isEmpty else {
            return nil
        }

        let choices = calendars.map { each in
            let appendText = each == defaultCalendar ? defaultListText : ""
            let calendarItem = ChoicePaletteItem(type: "calendar", title: "\(each.title)\(appendText)")
            calendarItem.representedObject = each
            return calendarItem
        }

        let choice = await ChoicePaletteWindowController.choose(
            outlineEditor.outlineEditorViewController?.view.window,
            placeholder: placeholder,
            items: flattenChoicePaletteItemBranches(choices)
        )
        return choice?.items.first?.representedObject as? EKCalendar
    }

    /// Asks the user to pick reminders, grouped by list. Returns nil when the
    /// palette is dismissed.
    static func chooseReminders(_ outlineEditor: OutlineEditorType, placeholder: String, useDefaultList: Bool = false, allowCompletedReminders: Bool = false) async throws -> [EKReminder]? {
        let reminders = try await fetchReminders(useDefaultList: useDefaultList, allowCompletedReminders: allowCompletedReminders)
        var choices = [ChoicePaletteItem]()
        var idsToCalendarItems = [String: ChoicePaletteItem]()
        let defaultCalendar = eventStore.defaultCalendarForNewReminders()

        func calendarGroupItemForCalendar(calendar: EKCalendar) -> ChoicePaletteItem {
            if let calendarItem = idsToCalendarItems[calendar.calendarIdentifier] {
                return calendarItem
            } else {
                let isDefaultCalendar = calendar == defaultCalendar
                let appendText = isDefaultCalendar ? defaultListText : ""
                let title = calendar.title.replacingOccurrences(of: "\n", with: " ")
                let calendarItem = ChoicePaletteItem(type: "group", title: "\(title)\(appendText)")
                idsToCalendarItems[calendar.calendarIdentifier] = calendarItem
                if isDefaultCalendar {
                    choices.insert(calendarItem, at: 0)
                } else {
                    choices.append(calendarItem)
                }
                return calendarItem
            }
        }

        func priorityString(_ priority: Int) -> String {
            switch priority {
            case 0:
                return ""
            case 1 ..< 5:
                return "!!!"
            case 5:
                return "!!"
            default:
                return "!"
            }
        }

        for each in reminders {
            let calendarGroupItem = calendarGroupItemForCalendar(calendar: each.calendar)
            let reminderTitle = each.title.replacingOccurrences(of: "\n", with: " ")
            let reminderItem = ChoicePaletteItem(type: "reminder", title: reminderTitle)
            let priority = priorityString(each.priority)
            if !priority.isEmpty {
                reminderItem.title = "\(priority) \(reminderItem.title)"
            }
            reminderItem.representedObject = each
            calendarGroupItem.appendChild(reminderItem)
        }

        if choices.isEmpty {
            let noRemindersItem = ChoicePaletteItem(type: "group", title: defaultCalendar?.title ?? "")
            choices.append(noRemindersItem)
        }

        let now = Date()
        let dateFormatter = DateFormatter()
        dateFormatter.doesRelativeDateFormatting = true
        dateFormatter.dateStyle = .short
        dateFormatter.timeStyle = .short

        let choice = await ChoicePaletteWindowController.choose(
            outlineEditor.outlineEditorViewController?.view.window,
            placeholder: placeholder,
            allowsMultipleSelection: true,
            items: flattenChoicePaletteItemBranches(choices),
            willDisplayTableCellViewHandler: { item, cell in
                if let cell = cell as? ChoicePaletteTableCellView, let reminder = item.representedObject as? EKReminder {
                    if let dueDateComponents = reminder.dueDateComponents {
                        if let date = NSCalendar.current.date(from: dueDateComponents) {
                            cell.detailTextField.objectValue = " \(dateFormatter.string(from: date))"
                            if date < now {
                                let attributedString = cell.detailTextField.attributedStringValueRemovingForegroundColor
                                attributedString.addAttribute(NSAttributedString.Key.backgroundColor, value: reminder.calendar.color.withAlphaComponent(0.25), range: NSMakeRange(0, attributedString.length))
                                cell.detailTextField?.attributedStringValue = attributedString
                            }
                        } else {
                            cell.detailTextField.objectValue = nil
                        }
                    } else {
                        cell.detailTextField.objectValue = nil
                    }

                    let priority = priorityString(reminder.priority)
                    if !priority.isEmpty {
                        if let attributedString = cell.titleTextField?.attributedStringValueRemovingForegroundColor {
                            attributedString.addAttribute(NSAttributedString.Key.backgroundColor, value: reminder.calendar.color.withAlphaComponent(0.25), range: NSMakeRange(0, priority.utf16.count))
                            cell.titleTextField?.attributedStringValue = attributedString
                        }
                    }

                    if reminder.isCompleted {
                        if let attributedString = cell.titleTextField?.attributedStringValueRemovingForegroundColor {
                            attributedString.addAttribute(NSAttributedString.Key.strikethroughStyle, value: NSUnderlineStyle.single.rawValue, range: NSMakeRange(0, attributedString.length))
                            cell.titleTextField?.attributedStringValue = attributedString
                        }
                    }
                }
            }
        )
        return choice?.items.compactMap { $0.representedObject as? EKReminder }
    }
}

extension EKReminder {
    var isLossyOnImport: Bool {
        if let alarms = alarms {
            if alarms.count > 1 {
                return true
            } else {
                let alarm = alarms[0]
                if alarm.structuredLocation != nil || alarm.emailAddress != nil {
                    return true
                }
            }
        }

        if hasAttendees {
            return true
        }

        if hasRecurrenceRules {
            return true
        }

        if location != nil {
            return true
        }

        return false
    }
}
