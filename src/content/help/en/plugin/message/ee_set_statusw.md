# EE\_SET\_STATUSW

Displays a Unicode message on the status bar. You can send this message
explicitly or use the [Editor\_SetStatusW](../macro/editor_setstatusw) inline function.

If the status bar is hidden, nothing happens.

```cpp
EE_SET_STATUSW
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szStatus;
```

## Parameters

`szStatus`

Specifies a message text to be displayed on the status bar.

`nFlags`

Specifies one of STATUS\_FLAG\_NONE, STATUS\_FLAG\_MESSAGE, STATUS\_FLAG\_WARNING, and STATUS\_FLAG\_ERROR. You can combine it with STATUS\_FLAG\_ERASE\_SHORTLY.

| Value | Meaning |
| --- | --- |
| STATUS\_FLAG\_NONE | Displays a message in a normal color. Supported on Version 22.1.3 or later. |
| STATUS\_FLAG\_MESSAGE | Displays a message in the default highlight color. Supported on Version 22.1.3 or later. |
| STATUS\_FLAG\_WARNING | Displays a message on a yellow background. Supported on Version 22.1.3 or later. |
| STATUS\_FLAG\_ERROR | Displays a message on a red background. Supported on Version 22.1.3 or later. |
| STATUS\_FLAG\_ERASE\_SHORTLY | Erases the message about one second after it is displayed. Supported on Version 22.1.3 or later. |

## Return Values

The return value is not used.
