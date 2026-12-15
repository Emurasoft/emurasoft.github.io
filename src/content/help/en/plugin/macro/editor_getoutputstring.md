# Editor\_GetOutputString

Retrieves the text in the Output Bar. You can use this inline function or explicitly send the [EE\_GET\_OUTPUT\_STRING](../message/ee_get_output_string)
message.

```cpp
UINT Editor_GetOutputString( HWND hwnd, UINT cchBuf, LPWSTR pBuf );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`cchBuf`

Specifies the size of the buffer in characters including the terminating NULL character.

`pBuf`

Specifies the pointer to the buffer that receives the text.

## Return Values

If `cchBuf` is 0 or `pBuf` is NULL, the return value is the size of the buffer, in characters including the terminating NULL character, needed to receive the text. Otherwise, the return value is the number of characters copied, including the terminating NULL character. The return value is 0 if the Output Bar has not been created.

## Version

Supported on EmEditor Version 9.00 or later.
