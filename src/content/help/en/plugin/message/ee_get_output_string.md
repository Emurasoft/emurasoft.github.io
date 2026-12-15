# EE\_GET\_OUTPUT\_STRING

Retrieves the text in the Output Bar. You can send this message explicitly or by using the [Editor\_GetOutputString](../macro/editor_getoutputstring) inline function.

```cpp
EE_GET_OUTPUT_STRING
wParam = (WPARAM) (UINT) cchBuf;
lParam = (LPARAM) (LPWSTR) pBuf;
```

## Parameters

`cchBuf`

Specifies the size of the buffer in characters including the terminating NULL character.

`pBuf`

Specifies the pointer to the buffer that receives the text.

## Return Values

The return value is the size of the buffer in characters including the terminating NULL character needed to receive the text. The return value is 0 if the Output Bar has not been created.

## Version

Supported on EmEditor Version 9.00 or later.
