# EP\_SET\_UNINSTALL

Uninstalls the plug-in.

```
EP_SET_UNINSTALL
hwnd = hwndParent;
wParam = (WPARAM) (LPWSTR) pszUninstallCommand;
lParam = (LPARAM) (LPWSTR) pszUninstallParam;
```

## Parameters

`hwndParent`

The window handle of the Plug-ins Settings dialog box.

`pszUninstallCommand`

Pointer to a buffer of MAX\_PATH characters that receives the command to run when the return value is UNINSTALL\_RUN\_COMMAND.

`pszUninstallParam`

Pointer to a buffer of MAX\_PATH characters that receives the parameter for the command to run when the return value is UNINSTALL\_RUN\_COMMAND.

## Return Values

The return value is one of following values.

| Value | Meaning |
| --- | --- |
| UNINSTALL\_FALSE | Does not uninstall. |
| UNINSTALL\_SIMPLE\_DELETE | Simply removes the plug-in DLL file. |
| UNINSTALL\_RUN\_COMMAND | Runs the specified command. |

TRUE (1) has the same meaning as UNINSTALL\_SIMPLE\_DELETE, and FALSE (0) has
the same meaning as UNINSTALL\_FALSE.

## Remarks

If the return value is not UNINSTALL\_FALSE, EmEditor sends the [EVENT\_CLOSE](../event/index) event and unloads the plug-in before it deletes the DLL file or runs the command.

## Version

Supported on Version 3.00 or later. However, the return value UNINSTALL\_RUN\_COMMAND and pszUninstallCommand parameter and pszUninstallParam parameter are supported on Version 6.00 or later.
