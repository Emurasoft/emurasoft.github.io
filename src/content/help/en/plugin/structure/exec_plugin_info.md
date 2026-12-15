# EXEC\_PLUGIN\_INFO

Used by [EE\_EXEC\_PLUGIN](../message/ee_exec_plugin) message.

```cpp
typedef struct _EXEC_PLUGIN_INFO {
	UINT cbSize;
	LONG nFlags;
	LPCWSTR pszName;
	WPARAM wParam;
	LPARAM lParam;
	LONG_PTR nResult;
} EXEC_PLUGIN_INFO;
```

## Fields

`cbSize`

Specifies the size of this structure, sizeof( EXEC\_PLUGIN\_INFO ).

`nFlags`

Specifies a combination of the following values. PLUGIN\_FLAG\_EXEC\_COMMAND, PLUGIN\_FLAG\_USER\_MSG, and PLUGIN\_FLAG\_QUERY\_STATUS must be mutually exclusively specified.

| Value | Meaning |
| --- | --- |
| PLUGIN\_FLAG\_EXEC\_COMMAND | Runs the plug-in as if a user selected the plug-in command. The wParam and lParam parameters are ignored when this is specified. |
| PLUGIN\_FLAG\_USER\_MSG | Sends a message to the plug-in using the wParam and lParam parameters. |
| PLUGIN\_FLAG\_QUERY\_STATUS | Retrieves the plug-in status. The wParam and lParam parameters are ignored when this is specified. |
| PLUGIN\_FLAG\_ABSOLUTE\_PATH | The pszName contains the full path to the file. If this flag is not specified, the plug-in must exist in the default plug-in folder, which is PlugIns subfolder of the EmEditor install folder. |

`pszName`

Specifies the plug-in file name.

`wParam`

Specifies the first parameter to send to the plug-in. The meaning of the parameter depends on each plug-in.

`lParam`

Specifies the second parameter to send to the plug-in. The meaning of the parameter depends on each plug-in.

`nResult`

Receives the result. If PLUGIN\_FLAG\_USER\_MSG is specified, this is the value the plug-in returns. If PLUGIN\_FLAG\_QUERY\_STATUS is specified, this is a combination of the following values. Otherwise, this is 0.

| Value | Meaning |
| --- | --- |
| STATUS\_ENABLED | The plug-in command is enabled. |
| STATUS\_LATCHED | The plug-in command is checked. |

## Version

Supported on EmEditor Professional Version 15.5 or later.
