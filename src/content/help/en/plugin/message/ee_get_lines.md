# EE\_GET\_LINES

Retrieves the number of the lines for the specified document. You can send this message
explicitly or use the [Editor\_DocGetLines](../macro/editor_docgetlines) inline function or the [Editor\_GetLines](../macro/editor_getlines) inline function.

```cpp
EE_GET_LINES
wParam = (WPARAM) MAKEWPARAM(nLogical, iDoc+1);
lParam = hDoc;
```

## Parameters

`nLogical`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |

`iDoc`

Specifies the index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. A one-based index should be specified at the higher word of wParam. If 0 is specified at the higher word of wParam, the currently active document will
be targeted.

`hDoc`

Optionally, specifies the handle to the target document. iDoc must be zero if you specify this parameter.

## Return Values

Returns the number of the lines in the document. If the last line is ended with
a return, the last line will be counted. If the text is empty, returns one.
