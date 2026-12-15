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

Specifies the character length of the selection.

## Return Values

The return value is not used.
