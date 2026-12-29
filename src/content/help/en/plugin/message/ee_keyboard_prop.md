# EE\_KEYBOARD\_PROP

Displays the Keyboard Properties for the specified command ID and configuration. You can send this message explicitly or use the
[Editor\_KeyboardProp](../macro/editor_keyboardprop) inline function.

```cpp
EE_KEYBOARD_PROP
wParam = (WPARAM)(UINT)nCmdID;
lParam = (LPARAM)(LPCWSTR)pszConfigName;
```

## Parameters

`nCmdID`

Specifies the command ID for the initial selection on the Keyboard Properties.

`pszConfigName`

Specifies the configuration for which EmEditor displays the Keyboard Properties. If this is NULL, the keyboard settings of all configurations are displayed.

## Return Values

If the user selects OK on the Keyboard Properties, the return value is TRUE. If the user selects Cancel, the return value is FALSE.

## Version

Supported on EmEditor Professional Version 7.00 or later.
