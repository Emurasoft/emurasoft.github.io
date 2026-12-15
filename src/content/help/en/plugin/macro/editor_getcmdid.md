# Editor\_GetCmdID

Obtains the Plug-in command ID. You can use this inline function or explicitly send the [EE\_GET\_CMD\_ID](../message/ee_get_cmd_id)
message.

```cpp
UINT Editor_GetCmdID( HWND hwnd, HINSTANCE hInstance );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`hInstance`

Specifies the Plug-in instance handle.

## Return Values

Returns command ID to run this Plug-in.
