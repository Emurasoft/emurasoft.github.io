# EE\_SERIAL\_TO\_LOGICAL

Converts the serial position to the logical coordinates. The serial position
is the zero-based index of the character from the beginning of the entire text. Newlines are also counted: CR+LF counts as two characters, and CR only or LF only counts as one.
You can send this message explicitly or use the
[Editor\_SerialToLogical](../macro/editor_serialtological)
inline function.

```cpp
EE_SERIAL_TO_LOGICAL
wParam = (WPARAM) (UINT_PTR) nSerial;
lParam = (LPARAM) (POINT_PTR*) pptLogical;
```

## Parameters

`nSerial`

Specifies a serial position to be converted. If the position is beyond the end of the text, the coordinates of the end of the text are returned.

`pptLogical`

Pointer to a [POINT\_PTR structure](../structure/point_ptr) that will receive the converted logical
coordinates.

## Return Values

The return value is not used.
