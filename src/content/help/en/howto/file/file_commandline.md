# Using Command Line Options

Command line options can be specified in the Run dialog box on the Start menu or a Command Prompt window. On a Mac, the same options are used with the `emeditor` command in Terminal; see [To Use the emeditor Command in Terminal](../mac/mac_commandline).

## Syntax

### Open a file or files

```
[/sp] "File1" "File2" "File3" ... [/r] [/fh] [/nr] [/l LineNumber] [/cl ColumnNumber] [/tail] [/cp encoding] [/c "Config"] [/mf "MacroPath"]
```

### Create a new file

```
[/sp] [/cd] [/c "Config"] [/mf "MacroPath"]
```

### Create a new file and paste

```
[/sp] /i [/cd] [/c "Config"] [/mf "MacroPath"]
```

### Create a new file and paste with quote

```
[/sp] /iq [/cd] [/c "Config"] [/mf "MacroPath"]
```

### Create a new file and paste with quote and returns

```
[/sp] /iqr [/cd] [/c "Config"] [/mf "MacroPath"]
```

### Display the Tray Icon

```
/ti
```

### Print a file

```
[/sp] "File" /p [/nr] [/cp encoding]
```

### Compare two files

```
/cmp "File1" "File2"
```

### Convert a file encoding

```
[/sp] "SrcFile" [/nr] [/cp EncodingToOpen] [/c "Config"] /cps EncodingToSave [/ss+] [/scrlf] /sa "DestFile"
```

To save without the Unicode signature (BOM), use /ss- instead of /ss+. /cps and /sa are both required; without them, the file is opened and not converted. Only one file can be converted at a time.

### Display Find in Files dialog box

```
/fd
```

### Display Replace in Files dialog box

```
/rd
```

### Find in files

```
/fc "FindWhat" [/fr] [/fw] [/x] [/fn] [/fu "FilesToIgnore"] [/cp encoding] "path"
```

To search without matching case, use /fi instead of /fc.

### Replace in files

```
/fc "FindWhat" [/fr] [/fw] [/x] [/ko] [/fu "FilesToIgnore"] [/cp encoding] "path" /rw "ReplaceWith" [/bk "BackupFolder"]
```

To search without matching case, use /fi instead of /fc. /ko and /bk cannot be specified simultaneously.

### Open a file and replace

```
"File" /rc "FindWhat" [/fw] [/x] [/cp encoding] /rw "ReplaceWith"
```

This command is called internally during the Replace in Files process. To search without matching case, use /ri instead of /rc.

### Restore workspace

```
/ws
```

The tray icon and the Jump List use this command to restore the workspace.

### Save workspace

```
/wss
```

The tray icon and the Jump List use this command to save the workspace.

### Grab text with EmEditor

```
/eh
```

This command is called from the Tray Icon when the shortcut key to grab text with EmEditor defined in the Customize Tray Icon dialog box is pressed.

### Display Help

```
/?
```

## Options {#commandline-options}

|     |     |
| --- | --- |
| `/?` | displays Help. |
| `/act` | activates EmEditor if it is already running, or launches EmEditor if it is not already running. `/act` must be the first option. If EmEditor is already running, the rest of the command line is ignored. |
| `/bk "BackupFolder"` | specifies a backup folder when replacing in files. |
| `/c "Config"` | sets the configuration. |
| `/ca` | closes all documents. |
| `/car` | closes all documents including a hidden window if the "Quick Start" option is enabled. |
| `/cd` | set the current directory as the default folder in the Open dialog box. |
| `/cjl` | customizes the Jump List. |
| `/cl ColumnNumber` | logical column number. A negative number means the number of characters from the end of the line. |
| `/clw` | clears the workspace. |
| `/cmp` | compares two files. Exactly two files must be specified. |
| `/cp Encoding` | sets an encoding to open as. An encoding can be one of [Encoding Constants](../../macro/const/const_encoding). A combination with following values can be specified.<br><table><tr><td>`131072`</td><td>Detects Unicode signature (BOM).</td></tr><tr><td>`262144`</td><td>Detects UTF-8.</td></tr><tr><td>`524288`</td><td>Detects HTML/XML Charset.</td></tr><tr><td>`1048576`</td><td>Detects all encodings.</td></tr></table> |
| `/cps Encoding` | sets an encoding to save as. Use with /sa. An encoding can be one of [Encoding Constants](../../macro/const/const_encoding). |
| `/csv "CSVName"` | sets the initial CSV mode, and the CSV detection is disabled. _CSVName_ can be the name of the CSV format or the index number. If 0 is specified, the normal mode is used. |
| `/di "Folder"` | specifies the working folder when creating a new document. Used internally by EmEditor. |
| `/eh` | grabs a text box contents. |
| `/eesln "SolutionFile"` | opens a solution file in the Projects plug-in. {{pro}} |
| `/extla Lines` | specifies the number of additional lines to display above each matched line when finding in files. See the [**Extract Options** dialog box](../../dlg/extract_options/index). |
| `/extlb Lines` | specifies the number of additional lines to display below each matched line when finding in files. |
| `/extsep "Separator"` | specifies the delimiter used with /extla and /extlb. |
| `/fast` | opens the file in [Fast View mode](file_fast_view) even if the file is smaller than the **Minimum file size to enable Fast View mode** on the [**Fast View** page](../../dlg/customize/fast_view/index) of the **Customize** dialog box. |
| `/fc "FindWhat"` | find in files (case sensitive). |
| `/fcrlf` | treats CR and LF separately. Use with /fc, /fi, /rc, or /ri. |
| `/fd` | displays the [**Find in Files** dialog box](../../dlg/find_in_files/index). |
| `/ff "FindWhat"` | find a string directly within the opened document. Can be combined with /mc, and with /x or /xnr. /fw has no effect. |
| `/ffmaxmd yyyy-mm-dd` | finds or replaces in files only if they were modified on or before this date. Specify it after the file path. |
| `/ffminmd yyyy-mm-dd` | finds or replaces in files only if they were modified on or after this date. Specify it after the file path. |
| `/fi "FindWhat"` | find in files (ignore case). |
| `/fh` | highlights searched strings. |
| `/fhf` | filters using the last searched string(s). |
| `/fn` | displays only file names when finding in file. |
| `/fn2` | displays only matched lines when finding in files. |
| `/fn3` | displays only matched strings when finding in files. |
| `/fn4` | displays file names, lines, and matched strings when finding in files. |
| `/fn5` | displays file names and matched strings when finding in files. |
| `/fn6` | displays file names, lines, and matched lines when finding in files. Long lines are truncated. |
| `/fu "FilesToIgnore"` | ignores the following file or folder names. |
| `/fr` | search in sub folders when finding in files (use with /fc or /fi). |
| `/fw` | searches only words. |
| `/fzy` | uses [Fuzzy Matching](../../dlg/fuzzy_options/index). Use with /fc, /fi, /rc, or /ri. |
| `/gcf` | counts frequent strings in the results when finding in files. Use with /fn2 or /fn3. /gcf has no effect if /uob is specified. |
| `/gib` | ignores binary files when finding or replacing in files. |
| `/hide` | runs EmEditor as a hidden window when the "Quick Start" option is enabled. {{pro}} |
| `/i` | pastes a text string from the Clipboard. |
| `/ims` | opens the file as a new untitled document, and deletes the file. The tray icon uses this option for the [**Show Last Message** command](../../cmd/view/show_last_message). |
| `/ipi` | refreshes the plug-in list. used from plug-in installers. |
| `/iq` | pastes a text string in quotes from the Clipboard. |
| `/iqr` | pastes a text string in quotes and returns from the Clipboard. |
| `/ko` | keeps modified files open when replacing in files. |
| `/l LineNumber` | move cursor to the logical line number. A negative number means the number of lines from the bottom of the file. |
| `/layout "Layout"` | uses a specified layout. |
| `/max limit` | Stops find or replace in files when the number of matches reaches this number. |
| `/mc` | matches cases when /ff is used to find a string. |
| `/mcp` | runs the [EmEditor MCP server](../mcp/index), which lets an AI app control EmEditor. `/mcp` must be the first option. See Examples for details. {{pro}} |
| `/mf` | specifies a macro file to run. {{pro}} |
| `/n` | always start as a new file. |
| `/ncp` | suppresses "The specified file does not exist. Open as a new file?" prompt when a specified file is not found. This option does not apply when restoring files from a workspace. |
| `/ne` | specifies event-triggered macros should be disabled. |
| `/ng` | always creates a new group window. |
| `/notmp` | opens the file without using disk-based mode. |
| `/nr` | does not add the file path to the recent file list. |
| `/od` | displays the Open dialog box to select files to open. |
| `/ol "licenseFilePath"` | Register EmEditor using an [offline license](../offline_registration/index). `licenseFilePath` is the file path to the license file. The license info is written to `HKEY_CURRENT_USER` for desktop installation and `eeCommon.ini` for portable version. |
| `/ola "licenseFilePath"` | Register EmEditor using an [offline license](../offline_registration/index). `licenseFilePath` is the file path to the license file. The license info is written to `HKEY_LOCAL_MACHINE`, which requires administrator permissions. |
| `/p` | prints the file. Only one file can be printed at a time. |
| `/pos left top right bottom` | specifies the window position with four integers (left, top, right, bottom). |
| `/r` | read-only mode. |
| `/rboost` | uses Boost.Regex as the regular expression engine when finding or replacing in files. Use with /x. |
| `/rc "FindWhat"` | replaces in the opened file (case sensitive). Use with /rw. |
| `/rd` | displays the [**Replace in Files** dialog box](../../dlg/replace_in_files/index). |
| `/regemail "email"` | specifies the registration email address for registration. |
| `/register` | registers EmEditor per-machine. See Examples for details. |
| `/registerrenew` | renews the per-machine registration and its device token. See Examples for details. |
| `/regkey "regKey"` | specifies the registration key for registration. |
| `/reglabel "label"` | specifies the device label for registration. |
| `/regname "name"` | specifies the licensed user name for registration. |
| `/rh` | opens HTML files as read-only. Used internally. |
| `/ri "FindWhat"` | replaces in the opened file (ignore case). Use with /rw. |
| `/ronigmo` | uses Onigmo as the regular expression engine when finding or replacing in files. Use with /x. |
| `/rr` | opens files in folders recursively. |
| `/rw` | specifies a string to be replaced with. |
| `/sa "DestFile"` | specifies a file name to save as after the encoding conversion. Use with /cps. Only one file can be converted at a time. |
| `/sca` | saves and closes all opened documents. |
| `/scrlf` | saves the file using CR+LF as newline characters after the encoding conversion. Use with /cps and /sa. |
| `/scr` | saves the file using the CR only as newline characters after the encoding conversion. Use with /cps and /sa. |
| `/slf` | saves the file using the LF only as newline characters after the encoding conversion. Use with /cps and /sa. |
| `/sp` | specifies that a new separate process from other EmEditor windows should be run. `/sp` must be the first option; otherwise, it is ignored. This option is useful when a new EmEditor window must be launched from another application because the application must monitor the process termination so it can detect the file modification. If this is specified, however, some features including tab operations will be disabled, and will void support. |
| `/ss+` | saves the file with a Unicode signature (BOM) after the encoding conversion. Use with /cps and /sa. |
| `/ss-` | saves the file without a Unicode signature (BOM) after the encoding conversion. Use with /cps and /sa. |
| `/tail` | opens the file in [Fast View mode](file_fast_view) and moves the cursor to the last line of the file, like `/fast /l -1`. The end of the file is displayed immediately, while the positions of the lines are still being indexed. If `/tail` is specified, `/l` is ignored. `/cl` can specify the column number. |
| `/ti` | displays the Tray Icon. |
| `/unregister` | unregisters EmEditor per-machine and per-user. See Examples for details. |
| `/uob` | uses the Output Bar to display the Find in Files results. |
| `/usetmp` | opens the file in disk-based mode regardless of the file size. |
| `/x` | finds or finds in files using a regular expression. |
| `/xnr` | finds or finds in files using a number range expression. |
| `/ws` | restores the workspace. |
| `/wsf "WorkspaceFile"` | restores the specified workspace. |
| `/wss` | saves the workspace of the current virtual desktop. |
| `/wsse` | saves the workspace of all virtual desktops. |
| `/wssef "WorkspaceFile"` | saves the workspace of all virtual desktops to the specified file. |
| `/wssf "WorkspaceFile"` | saves the workspace of the current virtual desktop to the specified file. |

## Examples

### `/rr`

```
/rr *.htm
```

opens all .htm files including all sub folders.

### `/p`

```
/p "filename"
```

prints filename.

### `/r`

```
/r "filename"
```

opens filename in read-only mode.

### `/c`

```
/c "Text" "filename"
```

opens filename in the Text configuration, which is the default configuration.

### `/l`

```
/l 123 "filename"
```

opens filename, jumps to the 123rd line and displays it.

```
/l -1 "filename"
```

opens filename, jumps to the last line and displays it.

```
/tail "filename"
```

opens filename in Fast View mode, jumps to the last line and displays it. The end of the file is displayed immediately, while the positions of the lines are still being indexed.

### `/ff`

```
/ff "what" /mc "filename"
```

opens filename, and finds what matching cases.

```
/fh
```

highlights string of last search.

### `/ti`

```
/ti
```

opens as a tray icon.

### `/fi`

```
/fi "ABC" "c:\Temp\*.txt"
```

searches for the string ABC
from all files with the extension .txt on the c:\\Temp folder while ignoring case.

```
/fi "abc" /fr /fw /fn /fu "_*;*.bak" /cp 65536 "c:\test\*.htm;*.txt"
```

searches for the string abc from all files with the extension .htm and .txt on the c:\\test folder while ignoring case. it searches sub folders, searches only words, displays only file names,
ignores file or folder names matching "\_\*;\*.bak", and uses the system default encoding.

### `/fc`

```
/fc "[a-e]" /fr /x /fu "_*;*.bak" /cp 65536 "c:\test\*.htm;*.txt"
```

searches for text matching a regular expression \[a-e\] from all files with the extension .htm and .txt on the c:\\test folder while not ignoring case. it searches sub folders, ignores file or folder names matching "\_\*;\*.bak", and uses the system default encoding.

```
"c:\test\utf16.txt" /cp 65537 /cps 65001 /ss- /sa "c:\test\utf8.txt" /scrlf
```

converts a UTF-16LE file c:\\test\\utf16.txt to UTF-8 without a Unicode signature and saves as c:\\test\\utf8.txt. The newline characters is converted to CR+LF.

### `/layout`

```
/layout "Focus Mode"
```

uses the "Focus Mode" layout.

### `/mcp`

```
/mcp
```

An AI app runs this command to connect to EmEditor. It does not open an EmEditor window, and it is not intended to be typed in a Command Prompt window.

To add the server to an AI app, select the STDIO type, set the command to the full path of `EmEditor.exe`, and set the argument to `/mcp`. For the Microsoft Store, `.appinstaller`, and `.msix` versions, use `%LOCALAPPDATA%\Microsoft\WindowsApps\emeditor.exe` as the command.

On a Mac, set the command to `/Applications/EmEditor.app/Contents/MacOS/EmEditor`. This requires EmEditor for Mac v26.5.1 or later.

**Enable AI** and **Enable MCP Server** must be turned on in EmEditor. See [EmEditor MCP Servers](../mcp/index).

### `/register`

```
/register /regname "Your Name" /regkey "Registration Key" /reglabel "Device label" /regemail "example@example.com"
```

The command runs per-machine registration of EmEditor. This allows all users on the same Windows machine to use the same license. To register for the current user only, use the [Register Product dialog box](../../dlg/regist/index).

The command returns an error for Portable and Store installations, because they cannot modify local machine registry entries. It cannot be used while another EmEditor.exe process is running.

The `/register` command requires the `/regname`, `/regkey`, and `/regemail` parameters. `/reglabel` is optional. The registration name is not sent to the service, but it is stored in the registry for all users on the machine. For details about the registration fields, see [Register Product dialog box](../../dlg/regist/index).

The command calls an API on `support.emeditor.com` to register EmEditor. If EmEditor is already registered, the previous device is unregistered after the new registration succeeds, or before it if the license has reached its device limit. Finally, the command displays a UAC prompt so that it can store device data in `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`.

If an error occurs during registration, the command writes an error message to stderr. You can run the command again with the same registration key, regardless of the previous attempt result, as running this command multiple times with the same registration key will only create up to one registered device.

A per-machine registration is valid for one year or until the device is unregistered. Use `/registerrenew` to renew it before it expires.

### `/registerrenew`

```
/registerrenew
```

The command renews the per-machine registration created by `/register`. The command takes no parameters. It cannot be used together with `/register` or `/unregister`, and it cannot be used while another EmEditor.exe process is running.

EmEditor renews a per-user registration automatically, but a per-machine registration is never renewed automatically because it needs to write to `HKLM`. Running `/registerrenew` makes EmEditor validate the device, obtain a new device token, and then display a UAC prompt so that it can store the token in `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`. If an error occurs, the command writes an error message to stderr.

The command returns an error for Portable and Store installations. It also returns an error if the computer is not registered per-machine; use `/register` to register it first.

### `/unregister`

```
/unregister
```

The command unregisters EmEditor. It is the counterpart of `/register`, and it takes no parameters. It cannot be used together with `/register` or `/registerrenew`. It cannot be used while another EmEditor.exe process is running.

The command unregisters the device registered for the current user and the device registered per-machine on `support.emeditor.com`, and then deletes the registration data from the registry. If EmEditor was registered per-machine, it displays a UAC prompt so that it can delete the device data from `HKEY_LOCAL_MACHINE\SOFTWARE\EmSoft\EmEditor v3\Common`. It also deletes the offline license entries created by `/ol` and `/ola`. Unlike the **Unregister** button of the [Registration Information dialog box](../../dlg/registration_info/index), the command does not ask for confirmation.

The command returns an error for Portable and Store installations. If an error occurs, the command writes an error message to stderr.

## Tips

- The string searched for in files must be after /fc or /fi.
- If no options are specified, the selected file will simply be opened.
- If /c is not specified and the associated extensions of the configuration are the same, open the file with that configuration.
- If a folder name is specified instead of a file name, the Open dialog box with that folder will be displayed. If /rr is also specified, all files in the folder and its sub folders will be opened.
- Wildcards (\* and ?) can be used in file names. Use /rr to include sub folders.
- /sp, /act, and /mcp must be the first option on the command line.
- Command line options are case sensitive. For instance /r will not be recognized if written as /R.
- When searching in files from the command line, escape sequences are on unless /x or /xnr is specified. /ff does not use escape sequences.
- A hyphen (-) can be used instead of a slash (/). For instance, -sp can be used instead of /sp.
- To set EmEditor as the default text editor for Git, open Git Bash and type: git config --global core.editor "emeditor.exe -sp".
