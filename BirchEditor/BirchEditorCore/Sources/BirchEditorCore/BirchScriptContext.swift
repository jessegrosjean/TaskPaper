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

    public var jsBirchCommands: JSValue {
        return jsBirch.forProperty("commands")
    }

    public var jsBirchPreferences: JSValue {
        return jsBirch.forProperty("preferences")
    }

    var jsOutlineSidebarClass: JSValue {
        return jsBirchExports.forProperty("OutlineSidebar")
    }

    var jsOutlineEditorClass: JSValue {
        return jsBirchExports.forProperty("OutlineEditor")
    }

    public var jsChoicePaletteClass: JSValue {
        return jsBirchExports.forProperty("ChoicePalette")
    }

    var jsStyleSheetClass: JSValue {
        return jsBirchExports.forProperty("StyleSheet")
    }

    public var jsSearchesConfigurationOutline: JSValue {
        return jsBirchExports.forProperty("searchesConfigurationOutline")
    }

    public var jsTagsConfigurationOutline: JSValue {
        return jsBirchExports.forProperty("tagsConfigurationOutline")
    }

    public var jsTaskPaperPluginInitFunction: JSValue {
        return jsBirchExports.forProperty("taskPaperPluginInitFunction")
    }

}
