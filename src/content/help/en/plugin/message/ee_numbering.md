# EE\_NUMBERING

Inserts numbering at the cursor position or vertical selection. You can send this message explicitly or use the [Editor\_Numbering inline function](../macro/editor_numbering).

```cpp
EE_NUMBERING
wParam = (WPARAM)(NUMBERING_INFO*)pNI;
lParam = 0;
```

## Parameters

`pNI`

Specifies the pointer to the [NUMBERING\_INFO structure](../structure/numbering_info). The `cbSize` member must be sizeof(NUMBERING\_INFO); otherwise, the message does nothing and returns zero.

## Return Values

The return value is an HRESULT: S\_OK (0) if the message succeeds, or an error value if it fails.

## Version

Supported on Version 19.1 or later.
