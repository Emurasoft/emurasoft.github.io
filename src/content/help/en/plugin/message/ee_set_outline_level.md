# EE\_SET\_OUTLINE\_LEVEL

Sets the outline level for the specified logical line. You can send this message
explicitly or use the [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel) inline function.

```cpp
EE_SET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = (LPARAM) (int) nLevel;
```

## Parameters

`nLogicalLine`

Specifies a logical line.

`nLevel`

Specifies an outline level. The maximum level is 63. If a larger value is specified, 63 is used.

## Return Values

The return value is the old outline level for the specified logical line.
If an error occurs, the return value will be -1. An error also occurs if the document is very large (EI\_IS\_LARGE\_DOC returns TRUE).

## Version

Supported on EmEditor Professional Version 6.00 or later.
