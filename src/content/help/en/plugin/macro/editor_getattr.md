# Editor\_GetAttr

Retrieves the configurations and attributes at the specified position. You can use this inline function or explicitly send the [EE\_GET\_ATTR](../message/ee_get_attr)
message.

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pAI`

Pointer to the [ATTR\_INFO](../structure/attr_info) structure.

## Return Values

The return value is TRUE if succeeded, or FALSE if failed.

## Version

Supported on EmEditor Version 9.00 or later.
