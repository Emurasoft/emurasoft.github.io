# Editor\_DocGetLines

Retrieves the number of the lines for the specified document. You can use this inline function or explicitly send the [EE\_GET\_LINES](../message/ee_get_lines) message.

```cpp
UINT_PTR Editor_DocGetLines( HWND hwnd, int iDoc, int nLogical );
UINT_PTR Editor_DocGetLines( HWND hwnd, HEEDOC hDoc, int nLogical );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the index of the target document. If -1 is specified, the currently active document will be targeted.

`hDoc`

Specifies the handle to the target document. If NULL is specified, the currently active document will be targeted.

`nLogical`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |

## Return Values

Returns the number of the lines in the document. If the last line is ended with
a return, the last line will be counted. If the text is empty, returns one.
