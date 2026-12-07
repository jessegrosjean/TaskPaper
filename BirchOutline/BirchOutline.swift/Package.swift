// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "BirchOutline",
    platforms: [
        .macOS("27.0"),
        .iOS("26.0"),
    ],
    products: [
        .library(name: "BirchOutline", targets: ["BirchOutline"]),
    ],
    targets: [
        .target(
            name: "BirchOutline",
            exclude: ["Resources/birchoutline.js.sha256"],
            resources: [.copy("Resources/birchoutline.js")]
        ),
        .testTarget(
            name: "BirchOutlineTests",
            dependencies: ["BirchOutline"],
            resources: [.copy("OutlineFixture.txt")]
        ),
    ],
    swiftLanguageModes: [.v6]
)
