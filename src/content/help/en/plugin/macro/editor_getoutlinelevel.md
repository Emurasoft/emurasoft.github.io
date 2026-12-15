# Editor\_GetOutlineLevel

Retrieves the outline level for the specified logical line. You can use this inline function or explicitly send the [EE\_GET\_OUTLINE\_LEVEL](../message/ee_get_outline_level) message.

```cpp
int Editor_GetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nLogicalLine`

Specifies a logical line.

## Return Values

The return value is the outline level for the specified logical line. If an
error occurs, the return value will be -1. An error also occurs if the document is very large (EI\_IS\_LARGE\_DOC returns TRUE).

## Version

Supported on EmEditor Professional Version 6.00 or later.
