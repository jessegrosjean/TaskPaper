---
layout: home.njk
title: TaskPaper 3.10
preview: true
date: 2026-12-07
version: 488
eleventyNavigation:
  key: 488
  parent: TaskPaper Releases
---

**This preview requires macOS 27.** It adopts the new macOS design, adds an embedded find panel, and lets you attach files to your lists.

- Added file attachments with optional previews
- Added Settings > Tasks > Show tasks as checkboxes
- Added highlighting of search matches in the editor
- Added saved search titles in the search bar, not queries
- Added Settings > Updates > Include preview releases
- Changed the window design for macOS 27
- Changed Show Sidebar to <kbd>⌃⌘S</kbd>, matching macOS
- Fixed a crash when scripts change items during editing
- Fixed find and replace (<kbd>⌘F</kbd>) to find in folded items

**For script authors:** everything below runs on one new automation API, so the command line, AI assistants and Shortcuts can all find, add and change items in the same way.

- Added Shortcuts actions for documents, items and windows
- Added the `taskpaper` command-line tool (TaskPaper menu)
- Added `taskpaper mcp`, an MCP server for AI assistants
