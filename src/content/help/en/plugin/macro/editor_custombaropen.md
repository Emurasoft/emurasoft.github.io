# Editor\_CustomBarOpen

Opens a custom bar. If other custom bars are already open at the same position, the new custom bar is added to them as a tab. If the custom bar for the same client window is already open, EmEditor brings it to the top. You can use this inline function or explicitly send the [EE\_CUSTOM\_BAR\_OPEN](../message/ee_custom_bar_open) message.

```cpp
UINT Editor_CustomBarOpen( HWND hwnd, CUSTOM_BAR_INFO* pCustomBarInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pCustomBarInfo`

Pointer to the [CUSTOM\_BAR\_INFO structure](../structure/custom_bar_info).

## Return Values

The return value is a custom bar ID, which is necessary when the custom bar is closed with the Editor\_CustomBarClose inline function. If the message fails, the return value is zero. If the custom bar for the same client window is already open, the ID of that custom bar is returned.

## Examples

For an example, see [Custom Bar (Tutorial)](../tutorial/custom_bar).

## Version

Supported on EmEditor Professional Version 6.00 or later.
