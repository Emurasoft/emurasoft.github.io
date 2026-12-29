# EE\_GET\_SEL\_TEXTW

Retrieves the selected Unicode text. You can send this message explicitly or
by using the [Editor\_GetSelTextW](../macro/editor_getseltextw) inline function.

```cpp
EE_GET_SEL_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## Parameters

`nBufferSize`

Specifies the maximum number of characters in words to copy to the buffer,
including the NULL character.

`szBuffer`

Pointer to the buffer that will receive the text. The buffer must be large enough for the whole text. Otherwise, the text is not complete.

## Return Values

If `nBufferSize` is zero, the return value is the required size, in words,
for a buffer that can receive the text. If `nBufferSize` is not zero, the return value is not used. The required size can be larger than necessary, for example if the newlines are LF only. To retrieve the length of the text, use [Editor\_GetSelLength](../macro/editor_getsellength), or `wcslen` after you retrieve the text. If nothing is selected, the required size is 1. In Fast View mode, the return value is 0 if more than 67,108,864 characters are selected.

If there are multiple selections, the texts of all selections are joined. A newline is added after each one if the [**Always insert newlines when copying multiple selections** check box](../../dlg/customize/edit/index) is selected.
