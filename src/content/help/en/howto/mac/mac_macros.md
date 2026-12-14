# Macros on a Mac

EmEditor for Mac runs the same macros as EmEditor for Windows, with the same objects, properties, and methods that the [Macro Reference](../../macro/index) describes. This page lists what is different on a Mac.

## Language

- Macros are JavaScript, and the file name extension is `.jsee`. EmEditor for Mac runs them with JavaScriptCore, the JavaScript engine of macOS.
- VBScript and the other script languages of Windows are not available. A `.vbee` macro does not run.
- `#language = "v8"` is not available. Leave the line out, or use `#language = "JavaScript"`.
- `#include` works. `#async` has no effect: a macro always runs to its end before EmEditor continues.
- Save a macro file as UTF-8 or UTF-16 with a signature (BOM) if it contains characters other than ASCII.

## Objects of Windows

A Mac has no ActiveX (COM) objects, but EmEditor provides the ones that macros use most:

Object | On a Mac
--|--
`alert`, `confirm`, `prompt`, `Sleep`, `Quit` | Available
`Enumerator` | Available
`new ActiveXObject("Scripting.FileSystemObject")` | The common methods: `FileExists`, `FolderExists`, `OpenTextFile`, `CreateTextFile`, `GetFile`, `CopyFile`, `MoveFile`, `DeleteFile`, `CreateFolder`, `DeleteFolder`, `BuildPath`, `GetFileName`, `GetParentFolderName`, `GetTempName`, and `GetSpecialFolder(2)` (the temporary folder)
`new ActiveXObject("ADODB.Stream")` | Text mode only
`new ActiveXObject("MSXML2.DOMDocument")` | `loadXML` and `parseError` only
Any other `ActiveXObject` | Not supported; the macro stops with an error
`WScript` | `WScript.Echo` only
`shell.SendKeys` | Not supported
`shell.Run` | Opens a file or an app, or runs a program in the sandbox of EmEditor

When a macro uses something that is not available, the macro stops with the message that it "is not supported on the Mac".

## Other differences

- **Paths.** A backslash in a path is read as a slash, and `~` is your home folder. There are no drive letters or UNC paths.
- **Files and folders.** A macro can read and write only the files and folders that EmEditor may use. See [Files, Folders, and Permissions on a Mac](mac_files_permissions).
- **`editor.ExecuteCommandByID`.** A command that EmEditor for Mac does not have does nothing.
- **`editor.ExecutePlugin`.** Works for the plug-ins that come with EmEditor, by their Windows file names, such as `"WordCount.dll"`.
- **`editor.Version`.** Returns the version of EmEditor for Mac, which is not the version of EmEditor for Windows.
- **`editor.GetProfileInt`, `GetProfileString`, `WriteProfileInt`, `WriteProfileString`.** A Mac has no registry. With `eeRegCommon`, the names of the common settings of Windows are mapped to the settings of the Mac. Other values are kept in a storage for macros only.
- **`document.Config`.** A property of a setting that EmEditor for Mac does not have cannot be read or written.
- **Encodings.** The system default encoding (`eeEncodingSystemDefault`) is UTF-8.
- **`shell.FindWindow`, `shell.ForegroundWindow`.** Only the windows of EmEditor are found.
- **`shell.GetKeyState`.** The Alt key is ⌥ (Option), and the Windows key is ⌘ (Command).

## To write a macro for both platforms

The environment variable `OS` is `Windows_NT` on Windows and is not set on a Mac:

```javascript
var isWindows = shell.GetEnv("OS") == "Windows_NT";
if (isWindows) {
    // Windows only
} else {
    // Mac
}
```

## To record and run macros

The **Macros** menu works as on Windows: **Start/Stop Recording** (⌃⇧R), **Run** (⌃⇧P), **Save As**, **Select**, **Edit**, **Customize**, and **My Macros**.

- The macros of **My Macros** are in the `Macros` folder of the [settings folder](mac_settings). You can change the folder in the options of the **Macros** menu.
- The **Macros** toolbar shows the macros of **My Macros**. {{pro}}
- The `/mf` option of the command line does not run a macro on a Mac.
- An AI app can run a macro through the `RunMacro` tool of the [EmEditor MCP server](../mcp/index).
