import Foundation

enum BirchError: Error {
    case runtimeError(String)
}

extension BirchError: LocalizedError {
    var errorDescription: String? {
        switch self {
        case .runtimeError(let string):
            return string
        }
    }
}
