# Editor\_SaveTemp

Saves the temporary text. You can use this inline function or explicitly send the [EE\_EDIT\_TEMP](../message/ee_edit_temp)
message.

```cpp
UINT Editor_SaveTemp( HWND hwnd, UINT nEditID );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nEditID`

Specifies the ID of the temporary text that you want to save.

## Return Values

The return value is the ID of the temporary text (`nEditID`) if it is found. Otherwise, the return value is zero.

## Version

Supported on EmEditor Version 9.00 or later.
