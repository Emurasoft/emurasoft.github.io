# Editor\_ToolbarOpen

Opens a custom toolbar. You can use this inline function or explicitly send
the [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open)
message.

```cpp
UINT Editor_ToolbarOpen( HWND hwnd, TOOLBAR_INFO* pToolbarInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pToolbarInfo`

Pointer to the [TOOLBAR\_INFO](../structure/toolbar_info) structure.

## Return Values

The return value is a custom toolbar ID. If the message fails, the return value is zero.

## Examples

For an example, see [Custom Toolbar (Tutorial)](../tutorial/toolbar).

## Version

Supported on EmEditor Professional Version 7.00 or later.
