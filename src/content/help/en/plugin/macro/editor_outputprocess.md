# Editor\_OutputProcess

Runs a program and redirects its output to the Output Bar or to the document, or sends text to the standard input of the running program. You can use this inline function or explicitly send the [EE\_OUTPUT\_PROCESS](../message/ee_output_process) message with a [PROCESS\_INFO](../structure/process_info) structure.

```cpp
BOOL Editor_OutputProcess( HWND hwnd, LPCWSTR pszAppName, LPCWSTR pszCmdLine, LPCWSTR pszDir, UINT nFlags, UINT nCP );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszAppName`

Specifies the program to run. This parameter can be NULL.

`pszCmdLine`

Specifies the command line. Any lines after the first line are sent to the standard input of the program. If FLAG\_STDIN is specified, specifies the text to send to the standard input of the running program.

`pszDir`

Specifies the current directory of the program. This parameter can be NULL.

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | Sets the keyboard focus to the Output Bar. |
| FLAG\_CLEAR\_OUTPUT | Clears the contents of the Output Bar before the program starts. |
| FLAG\_INCLUDE\_STDERR | Includes the standard error output. |
| FLAG\_INSERT\_VIEW | Inserts the output into the document at the cursor position instead of the Output Bar. |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | With FLAG\_INSERT\_VIEW, converts the newlines of the output to the newline type of the document. |
| FLAG\_STDIN | Does not start a program. Sends `pszCmdLine` to the standard input of the program that is already running. |
| FLAG\_WAIT\_FINISHED | Does not return until the program ends. This flag has no effect if FLAG\_INSERT\_VIEW is also specified. |
| FLAG\_CLOSE\_ON\_EXIT | Closes the Output Bar when the function returns. |
| FLAG\_ADD\_EOF | Adds an end-of-file character (0x1A) to the end of the standard input. |

`nCP`

Specifies the code page of the input and output of the program. 0 means the system ANSI code page.

## Return Values

If the program was started, the return value is nonzero. With FLAG\_STDIN, the return value is nonzero if the text was sent to the running program. Otherwise, the return value is zero. If a program started earlier is still running and FLAG\_STDIN is not specified, EmEditor terminates that program first, after asking the user if the prompt is enabled; if the user cancels, the return value is zero.

## Examples

The following example runs a command, and displays its output in the Output bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputString( hwndView, NULL, FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
	Editor_OutputProcess( hwndView, NULL, L"cmd.exe /c ver", NULL, FLAG_WAIT_FINISHED | FLAG_INCLUDE_STDERR, GetOEMCP() );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
