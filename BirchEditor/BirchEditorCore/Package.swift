// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "BirchEditorCore",
    platforms: [
        .macOS("27.0"),
        .iOS("26.0"),
    ],
    products: [
        .library(name: "BirchEditorCore", targets: ["BirchEditorCore"]),
    ],
    dependencies: [
        .package(path: "../../BirchOutline/BirchOutline.swift"),
    ],
    targets: [
        // NSTextStorage subclass and categories; SwiftPM keeps Objective-C
        // in its own target.
        .target(name: "BirchEditorObjC"),
        .target(
            name: "BirchEditorCore",
            dependencies: [
                "BirchEditorObjC",
                .product(name: "BirchOutline", package: "BirchOutline.swift"),
            ]
        ),
    ],
    swiftLanguageModes: [.v6]
)
