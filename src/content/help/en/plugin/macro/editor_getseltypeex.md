# Editor\_GetSelTypeEx

Obtains the type of selection status. You can use this inline function or explicitly send the [EE\_GET\_SEL\_TYPE](../message/ee_get_sel_type) message.

```cpp
int Editor_GetSelTypeEx( HWND hwnd, BOOL bNeedAlways );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`bNeedAlways`

If this parameter is TRUE, EE\_GET\_SEL\_TYPE returns the type of selection status even if none is selected. If this parameter is FALSE, EE\_GET\_SEL\_TYPE returns SEL\_TYPE\_NONE if none is selected.

## Return Values

Returns a combination of the following values. SEL\_TYPE\_NONE, SEL\_TYPE\_CHAR, SEL\_TYPE\_LINE, and SEL\_TYPE\_BOX cannot be combined. SEL\_TYPE\_KEYBOARD, SEL\_TYPE\_KEEP, SEL\_TYPE\_MULTI, and SEL\_TYPE\_SELECTED can be combined with other
values. Use `(nSelType & SEL_TYPE_MASK)` to retrieve the type without these values. If bNeedAlways is TRUE and if text is selected, a logical sum with SEL\_TYPE\_SELECTED will be returned. If bNeedAlways is FALSE, SEL\_TYPE\_SELECTED will not be used.

| Value | Meaning |
| --- | --- |
| SEL\_TYPE\_NONE | None is selected. |
| SEL\_TYPE\_CHAR | Characters are selected. |
| SEL\_TYPE\_LINE | Lines are selected. |
| SEL\_TYPE\_BOX | Boxes are selected. |
| SEL\_TYPE\_KEYBOARD | Selected by the keyboard. |
| SEL\_TYPE\_KEEP | The selection is kept while the cursor moves. |
| SEL\_TYPE\_MULTI | Multiple selections are available. |
| SEL\_TYPE\_SELECTED | Selected (when bNeedAlways = TRUE). |

## Version

Supported on EmEditor Professional Version 3.00 or later. However, bNeedAlways is supported on Version 5.00 or later. On the previous versions, bNeedAlways is assumed to be FALSE.
