# PROCESS\_INFO

Used by [Editor\_OutputProcess](../macro/editor_outputprocess) inline function ( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) message).

```cpp
typedef struct _PROCESS_INFO {
	size_t cbSize;
	LPCWSTR pszAppName;
	LPCWSTR pszCmdLine;
	LPCWSTR pszDir;
	UINT nFlags;
	UINT nCP;
} PROCESS_INFO;
```

## Fields

`cbSize`

Must be sizeof( PROCESS\_INFO ).

`pszAppName`

Specifies the program to run. This field can be NULL.

`pszCmdLine`

Specifies the command line. Any lines after the first line are sent to the standard input of the program. If FLAG\_STDIN is specified, specifies the text to send to the standard input of the running program.

`pszDir`

Specifies the current directory of the program. This field can be NULL.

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
| FLAG\_CLOSE\_ON\_EXIT | Closes the Output Bar when the message returns. |
| FLAG\_ADD\_EOF | Adds an end-of-file character (0x1A) to the end of the standard input. |

`nCP`

Specifies the code page of the input and output of the program. 0 means the system ANSI code page.
