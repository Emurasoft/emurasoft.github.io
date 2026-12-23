# Differences Between EmEditor for Windows and EmEditor for Mac

In this help, items marked {{mac}} apply only to EmEditor for Mac, and items marked {{win}} apply only to EmEditor for Windows. Items without either mark apply to both.

## Overview

| Feature | EmEditor for Windows | EmEditor for Mac |
| --- | --- | --- |
| System requirements | Windows 8.1 or later (x64) | macOS 26 or later on Apple silicon |
| Large files, Fast View mode, CSV, Sort, Delete Duplicate Lines | Yes | Yes |
| Find, Replace, Find in Files, Replace in Files, batch find and replace, filters | Yes | Yes |
| Compare, workspaces, Print, Print Preview | Yes | Yes |
| Markdown Design View, minimap, spell check, `.editorconfig` | Yes | Yes |
| Binary (ASCII View) and Binary (Hexadecimal View), Large File Controller | Yes | Yes |
| Syntax Checker | HTML, CSS, JSON, CSV, XML, and language servers (LSP) | CSV, JSON, XML |
| Language servers (LSP): Format Selection, Go to Definition, symbols in Quick Launch | Yes | No |
| Macros | JavaScript, JavaScript (V8), VBScript, and other script languages | JavaScript (JavaScriptCore). See [Macros on a Mac](mac_macros) |
| Plug-ins that come with EmEditor (Word Count, Open Documents, Search, Explorer, Word Complete, Snippets, Projects, CommitList, Web Preview, Chat with AI) | Yes | Yes |
| Third-party plug-ins | Yes | No |
| AI menu, AI-assisted writing, Chat with AI | Yes | Yes (no PowerShell tool in Chat with AI) |
| MCP server | Yes | Yes |
| External tools, Output bar, Web Browser bar | Yes | Yes. See [Files, Folders, and Permissions on a Mac](mac_files_permissions) |
| Sync of settings through a sync folder | Yes | Yes (shared with Windows). See [To Move and Sync Settings on a Mac](mac_settings) |
| Import of settings | Registry (.reg) or INI files | Settings of EmEditor for Mac, and settings of EmEditor for Windows from a .reg file or INI files |
| Portable setup (INI files) | Yes | No |
| Shortcut keys | Windows style | Mac default style or Windows style. See [Keyboard Shortcuts of EmEditor for Mac](mac_shortcuts) |
| Customize Menus (context menu, tab menu, User Menus) | Yes | Yes |
| Customize Menus (main menu) | Yes | No |
| Text Rendering, Shortcut, and Proxy pages of the Customize dialog box | Yes | No |
| Tray icon, Jump List | Yes | No |
| Shell integration | File Explorer context menu | **Services** menu of the Finder |
| Command line | `EmEditor.exe` | `emeditor` command in Terminal, with the same options. See [To Use the emeditor Command in Terminal](mac_commandline) |
| Licenses | Subscriptions, registration keys, lifetime licenses | Subscriptions and registration keys that expire. See [To Register EmEditor for Mac](mac_registration) |

## Terms

The help uses the names of Windows. On a Mac, read them as follows:

Windows | Mac
--|--
Ctrl, Alt, Windows key | ⌘ (Command) or ⌃ (Control), ⌥ (Option), ⌘ (Command). See [Keyboard Shortcuts of EmEditor for Mac](mac_shortcuts)
Right-click | Control-click, or a click with two fingers
File Explorer | Finder
Command Prompt, PowerShell | Terminal
Registry, INI files | The [settings folder](mac_settings) of EmEditor
Recycle Bin | Trash
Notification area (tray) | Not available
**About EmEditor**, **Check for Updates** on the **Help** menu | The same commands on the **EmEditor** menu
**Customize** on the **Tools** menu | Also **Settings** on the **EmEditor** menu (⌘,)

## Files

- **Newlines.** A new file has LF newlines on a Mac, and CR+LF on Windows.
- **Encodings.** A Mac has no system default (ANSI) code page. **System Default** means UTF-8, and **Paste as System Default Encoding** is the same as **Paste**.
- **Permissions.** EmEditor for Mac can use only the files and folders that you gave it. See [Files, Folders, and Permissions on a Mac](mac_files_permissions).
- **File associations.** Use **Get Info** in the Finder to make EmEditor the default app of a file type. The **Associate with EmEditor** button is not available.

## Windows and tabs

- The tab bar is EmEditor's own and is customized on the [**Tab** page](../../dlg/customize/tab/index) of the **Customize** dialog box, as on Windows. The tab bar of macOS is not shown.
- The main menu is the menu bar of macOS. It cannot be hidden or customized.
- The **Window** menu has **Minimize**, **Zoom**, and the other commands of macOS. Hold ⌥ to change **Minimize** to **Minimize All**.
- **Full Screen** of a layout uses the full screen of macOS.
- Dialog boxes use the system font; the options for the font of dialog boxes are not available.

## Display

- **App theme.** **System**, **Light**, **Dark**, and **Very dark** are available. With **System**, EmEditor uses **Light** when macOS is in the light appearance and **Very dark** when macOS is in the dark appearance.
- **Fonts.** The character sets of fonts, DirectWrite, and the **Text Rendering** page are for Windows. EmEditor for Mac draws text with Core Text.
- **Spelling.** EmEditor for Mac uses the spelling checker of macOS and its dictionaries, not Hunspell dictionaries.
- **Input methods.** macOS switches input sources itself; **Reconvert** and the command that toggles the IME are not available.

## Customize dialog box

The pages are the same as on Windows, except for these:

- **Text Rendering**, **Shortcut**, and **Proxy**: not available.
- [**Help**](../../dlg/customize/help/index): only the online help is available.
- [**Update**](../../dlg/customize/update/index): no downloads folder and no log files.
- [**Menus**](../../dlg/customize/menus/index): the main menu, the tray icon menu, and the Jump List cannot be customized.
- [**File**](../../dlg/customize/file/index): **Associate with EmEditor** and the options about detecting all encodings are not available.
- [**Search**](../../dlg/customize/search/index): the regular expression engines are Onigmo (Ruby and Perl syntax); Boost.Regex is not available.
- [**Syntax Check**](../../dlg/customize/validation/index): HTML and CSS are not checked, and the options of their checker are not available.
- [**Mouse**](../../dlg/customize/mouse/index): the font size changes with ⌘ and the mouse wheel.
- **Language Server** page of Configuration Properties: not available.

## Plug-ins

The plug-ins that come with EmEditor are built into EmEditor for Mac. {{pro}} You cannot add plug-ins of other makers, so **Add**, **Remove**, and **Uninstall** in the **Customize Plug-ins** dialog box are not available.

- **Explorer**: shows a folder that you select with **Choose Folder**. The shortcut menu has **Show in Finder**, **Rename**, and **Move to Trash**.
- **Projects**: shows the tree of solutions and projects. The symbol list, tools, and **Run** are not available.
- **CommitList**: works with the local repository. **Pull**, **Push**, and **Fetch** are not available.
- **Web Preview**: uses the web view of macOS (WebKit).
- **Snippets**: a snippet cannot run a command line.
- **Chat with AI**: the PowerShell tool is not available. MCP connectors require EmEditor for Mac v26.5.2 or later. See [EmEditor MCP Servers](../mcp/index) for the MCP server of EmEditor itself.

## Printing

- **Print** shows the print dialog of macOS, which also saves a PDF. **Page Setup** is kept for each configuration.
- **Print Preview** is EmEditor's own window, as on Windows.
- Printing uses the display font of the configuration.

## Crash reports

If EmEditor for Mac quit unexpectedly, the next start shows the **Crash Report** dialog box. Enter your email address and what you did before the crash, and click **Send Crash Report**. If **Save workspace after a crash** is selected on the [**Workspace** page](../../dlg/customize/workspace/index) of the **Customize** dialog box, EmEditor first asks whether to recover the unsaved documents.

## Only on a Mac

- **Install Command Line Tool**, **Services**, **Hide EmEditor**, and **Hide Others** on the **EmEditor** menu
- **Page Setup** and **Allow .editorconfig in This Folder** on the **File** menu
- **Shortcut keys** in the Start window
- **Helper Script** in the **Customize Tools** dialog box
