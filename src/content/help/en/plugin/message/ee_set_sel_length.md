# EE\_SET\_SEL\_LENGTH

Changes the character length of the selection. You can send this message
explicitly or use the
[Editor\_SetSelLength](../macro/editor_setsellength)
inline function.

```cpp
EE_SET_SEL_LENGTH
wParam = (WPARAM) (UINT_PTR) nLen;
lParam = 0;
```

## Parameters

`nLen`

Specifies the length of the selection in characters. CR+LF counts as two characters. The new selection begins at the beginning of the current selection, or at the cursor position if nothing is selected. If this parameter is 0, the selection is canceled, and the cursor moves to its beginning. The cursor stays at the beginning of the new selection, except in Fast View mode, where it moves to the end.

## Return Values

The return value is not used.
