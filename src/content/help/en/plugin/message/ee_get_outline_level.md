# EE\_GET\_OUTLINE\_LEVEL

Retrieves the outline level for the specified logical line. You can send this message
explicitly or use the [Editor\_GetOutlineLevel](../macro/editor_getoutlinelevel) inline function.

```cpp
EE_GET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = 0;
```

## Parameters

`nLogicalLine`

Specifies a zero-based logical line.

## Return Values

The return value is the outline level for the specified logical line. If an
error occurs, the return value will be -1. An error also occurs if the document is opened in disk-based mode (EI\_IS\_LARGE\_DOC returns TRUE) or in Fast View mode.

## Version

Supported on EmEditor Professional Version 6.00 or later.
