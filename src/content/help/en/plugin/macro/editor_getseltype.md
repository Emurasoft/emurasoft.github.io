# Editor\_GetSelType

Obtains the type of selection status. You can use this inline function or explicitly send the [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) message.

```cpp
int Editor_GetSelType( HWND hwnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

## Return Values

Returns a combination of the following values. SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, and SEL\_TYPE\_BOX cannot be combined. SEL\_TYPE\_KEYBOARD, SEL\_TYPE\_KEEP, and SEL\_TYPE\_MULTI can be combined with other values. Use `(nSelType & SEL_TYPE_MASK)` to retrieve the type without these values.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_NONE | None is selected. |
| SEL\_TYPE\_CHAR | Characters are selected. |
| SEL\_TYPE\_LINE | Lines are selected. |
| SEL\_TYPE\_BOX | Boxes are selected. |
| SEL\_TYPE\_KEYBOARD | Selected by the keyboard. |
| SEL\_TYPE\_KEEP | The selection is kept while the cursor moves. |
| SEL\_TYPE\_MULTI | Multiple selections are available. |

## Version

Supported on EmEditor Professional Version 3.00 or later.
