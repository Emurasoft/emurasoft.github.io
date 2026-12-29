# EE\_MANAGE\_DUPLICATES

Deletes or bookmarks duplicate lines. You can send this message explicitly or use
the [Editor\_ManageDuplicates](../macro/editor_manageduplicates) inline function.

```cpp
EE_MANAGE_DUPLICATES
wParam = 0;
lParam = (LPARAM) (MANAGE_DUPLICATES_INFO*) pManageDuplicatesInfo;
```

## Parameters

`pManageDuplicatesInfo`

Pointer to the [MANAGE\_DUPLICATES\_INFO](../structure/manage_duplicates_info) structure.

## Return Value

Returns the HRESULT value. A zero or positive value means success while a negative value means failure. The return value is S\_FALSE if nothing was changed, for example because the document is filtered. In Fast View mode, the return value is E\_NOTIMPL if MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY is specified, or if lines are to be deleted and editing is not enabled.

## Version

Supported on EmEditor Professional Version 16.4 or later.
