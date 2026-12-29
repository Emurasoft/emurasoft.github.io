# EE\_GET\_WORD

Retrieves a word at the cursor position. You can send this message explicitly or
by using the [Editor\_GetWord](../macro/editor_getword) inline function.

```cpp
EE_GET_WORD
wParam = (WPARAM) (UINT) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## Parameters

`nBufferSize`

Specifies the maximum number of characters to copy to the buffer,
including the NULL character.

`szBuffer`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required size, in characters including the terminating NULL character, for a buffer that can receive the text. If `nBufferSize` is smaller than this size, the buffer does not receive the whole word, and it can be empty.

## Version

Supported on EmEditor Version 10.00 or later.
