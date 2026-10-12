//
//  JavaScriptContext.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 6/28/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchOutline
import Foundation
import JavaScriptCore

extension BirchScriptContext {
    var jsBirch: JSValue {
        return jsBirchExports.forProperty("Birch")
    }

    var jsBirchCommands: JSValue {
        return jsBirch.forProperty("commands")
    }

    var jsBirchPreferences: JSValue {
        return jsBirch.forProperty("preferences")
    }

    var jsOutlineSidebarClass: JSValue {
        return jsBirchExports.forProperty("OutlineSidebar")
    }

    var jsOutlineEditorClass: JSValue {
        return jsBirchExports.forProperty("OutlineEditor")
    }

    var jsChoicePaletteClass: JSValue {
        return jsBirchExports.forProperty("ChoicePalette")
    }

    var jsStyleSheetClass: JSValue {
        return jsBirchExports.forProperty("StyleSheet")
    }

    var jsSearchesConfigurationOutline: JSValue {
        return jsBirchExports.forProperty("searchesConfigurationOutline")
    }

    var jsTagsConfigurationOutline: JSValue {
        return jsBirchExports.forProperty("tagsConfigurationOutline")
    }

    var jsTaskPaperPluginInitFunction: JSValue {
        return jsBirchExports.forProperty("taskPaperPluginInitFunction")
    }

    var jsWriteRoomPluginInitFunction: JSValue {
        return jsBirchExports.forProperty("writeRoomPluginInitFunction")
    }
}
