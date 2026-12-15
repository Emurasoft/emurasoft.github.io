# Run Method (Shell Object)

Runs a program in a new process.

### \[JavaScript\]

```javascript
nReturnCode = shell.Run( strCommand[, nWindowStyle[, bWaitOnReturn[, strParameter[, strFolder]]]] );
```

### \[VBScript\]

```vbscript
nReturnCode = shell.Run( strCommand[, nWindowStyle[, bWaitOnReturn[, strParameter[, strFolder]]]] )
```

## Parameters

`strCommand`

Specifies a command. Usually, this is a full path and name of the program file.

`nWindowStyle`

Specifies an integer value indicating the appearance of the program's window. This parameter can be omitted. This parameter can be one of the following values.

|     |     |
| --- | --- |
| Value | Description |
| 1 | Activates and displays a window. If the window is minimized or maximized, the system restores it to its original size and position. |
| 2 | Activates the window and displays it as a minimized window. |
| 3 | Activates the window and displays it as a maximized window. |
| 4 | Displays a window in its most recent size and position. The active window remains active. |

`bWaitOnReturn`

Specifies a boolean value indicating whether the script should wait for the program to finish executing before continuing to the next statement in your script. This parameter can be omitted.

`strParameter`

Specifies a parameter you want to pass as the command line. This parameter can be omitted.

`strFolder`

Specifies an initial directory. This parameter can be omitted.

## Remarks

If `nWindowStyle` is 0 or omitted, 1 is used. `strCommand` can also be a document file or a URL, which is opened by the associated program. If the program cannot be run, an error occurs.

## Examples

### \[JavaScript\]

```javascript
nReturnCode = shell.Run( "C:\\Windows\\calc.exe", 1 );
```

### \[VBScript\]

```vbscript
nReturnCode = shell.Run( "C:\Windows\calc.exe", 1 )
```

## Return Value

Returns a return code of the program if `bWaitOnReturn` is true. The return value is not used if `bWaitOnReturn` is false.

## Version

Supported on EmEditor Professional Version 22.1 or later.
