# Shell Object

This object starts programs, and reads information from Windows. To use it, write `shell`.

## Properties

| Property | Description |
| --- | --- |
| [`ForegroundWindow`](foreground_window) | Retrieves the current foreground window. |
| [`KeepRunning`](keep_running) | Retrieves or sets the flag to keep running the macro while using V8. |
| [`windows`](windows) | Returns the top-level Windows collection. |

## Methods

| Method | Description |
| --- | --- |
| [`CreateFolder`](create_folder) | Creates a folder. |
| [`DeleteFile`](delete_file) | Deletes one or more specified files. |
| [`DeleteFolder`](delete_folder) | Deletes one or more specified folders and their contents. |
| [`FileExists`](file_exists) | Returns true if a specified file exists; false if it does not. |
| [`FindWindow`](find_window) | Finds the top-level Window object by a class name and/or by a window title. |
| [`FolderExists`](folder_exists) | Returns true if a specified folder exists; false if it does not. |
| [`GetEnv`](get_env) | Retrieves an environment variable. |
| [`GetFileAttributes`](get_file_attributes) | Returns the attributes of a specified file or folder. |
| [`GetKeyState`](get_key_state) | Retrieves the status of the specified virtual key. |
| [`Run`](run) | Runs a program in a new process. |
| [`SendKeys`](send_keys) | Sends one or more keystrokes (or mouse activities) to the active window. |
| [`SetFileAttributes`](set_file_attributes) | Sets the attributes of a specified file or folder. |

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
create_folder
delete_file
delete_folder
file_exists
find_window
folder_exists
foreground_window
keep_running
get_env
get_file_attributes
get_key_state
run
send_keys
set_file_attributes
windows
```
