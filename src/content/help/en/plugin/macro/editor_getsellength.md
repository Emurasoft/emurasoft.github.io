# Editor\_GetSelLength

Retrieves the length of the selected text. You can use this inline function or explicitly send the [EE\_GET\_SEL\_LENGTH](../message/ee_get_sel_length) message.

```cpp
UINT_PTR Editor_GetSelLength( HWND hwnd, size_t nMaxLen = 0 );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nMaxLen`

Specifies the maximum length. If the length exceeds this value, this value is returned.

## Return Values

The return value is the length of the selected text.

## Version

Supported on EmEditor Professional Version 26.1 or later.
