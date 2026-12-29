# Editor\_SetStatusA

Displays an ANSI message on the status bar. You can use this inline function or explicitly send the [EE\_SET\_STATUSA](../message/ee_set_statusa) message.

If the status bar is hidden, nothing happens.

```cpp
void Editor_SetStatusA( HWND hwnd, LPCSTR szStatus );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`szStatus`

Specifies a message text to be displayed on the status bar.

## Return Values

The return value is not used.
