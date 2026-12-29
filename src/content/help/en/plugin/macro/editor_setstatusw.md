# Editor\_SetStatusW

Displays a Unicode message on the status bar. You can use this inline function or explicitly send the [EE\_SET\_STATUSW](../message/ee_set_statusw) message.

```cpp
void Editor_SetStatusW( HWND hwnd, LPCWSTR szStatus, UINT nFlags = 0 );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szStatus`

Specifies a message text to be displayed on the status bar.

`nFlags`

Specifies a combination of the following values. This parameter is available only if `EE_STRICT` is defined before plugin.h is included.

| Value | Meaning |
| --- | --- |
| STATUS\_FLAG\_NONE | Displays a message in a normal color. |
| STATUS\_FLAG\_MESSAGE | Displays a message in the default highlight color. |
| STATUS\_FLAG\_WARNING | Displays a message on a yellow background. |
| STATUS\_FLAG\_ERROR | Displays a message on a red background. |
| STATUS\_FLAG\_ERASE\_SHORTLY | Erases the message about one second after it is displayed. |

## Return Values

The return value is not used.

## Examples

The following example displays a warning on the status bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
