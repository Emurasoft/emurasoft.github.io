# EE\_LOGICAL\_TO\_SERIAL

Converts the logical coordinates to the serial position. The serial position
is the zero-based index of the character from the beginning of the entire text. Newlines are also counted: CR+LF counts as two characters, and CR only or LF only counts as one.
You can send this message explicitly or use the
[Editor\_LogicalToSerial](../macro/editor_logicaltoserial)
inline function.

```cpp
EE_LOGICAL_TO_SERIAL
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptLogical
```

## Parameters

`pptLogical`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that specifies the logical coordinates to be
converted. The position must exist in the document. A position beyond the end of the line or of the document returns a wrong value.

## Return Values

Return the serial position.
