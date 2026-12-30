# EE\_LINE\_FROM\_CHAR

Retrieves the index of the line that contains the specified character index
(the serial position). A character index is the zero-based index of the
character from the beginning of the entire text. Newlines are also counted: CR+LF counts as two characters, and CR only or LF only counts as one. You can send this message
explicitly or use the
[Editor\_LineFromChar](../macro/editor_linefromchar)
inline function.

```cpp
EE_LINE_FROM_CHAR
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (UINT_PTR) nSerialIndex;
```

## Parameters

`nLogical`

Specify one of the following values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |

`nSerialIndex`

Specifies the character index of the character contained in the line whose
number is to be retrieved. If this parameter is -1, EE\_LINE\_FROM\_CHAR
retrieves the line number of the current line (the line containing the
cursor).

## Return Values

The return value is the zero-based line number of the line containing the
character index specified by `nSerialIndex`. In Version 26.5.3 and earlier, lines hidden by a filter are counted in Fast View mode even in the display coordinates.
