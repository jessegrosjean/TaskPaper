//
//  main.swift
//  taskpaper
//
//  Command-line access to TaskPaper's automation methods. Calls go through
//  the running app when it has the target document open (or the method needs
//  the app), and otherwise run in-process against the file.
//

import Foundation

setvbuf(stdout, nil, _IOFBF, 0)

let exitCode = MainActor.assumeIsolated {
    TaskPaperCommand(arguments: Array(CommandLine.arguments.dropFirst())).run()
}
exit(exitCode)
