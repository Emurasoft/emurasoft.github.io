# EE\_FIND\_REPLACE

Searches or replaces a string. You can send this message
explicitly or use the [Editor\_FindReplace](../macro/editor_findreplace) or [Editor\_BatchFindReplace](../macro/editor_batchfindreplace) inline function.

```cpp
EE_FIND_REPLACE
wParam = (WPARAM) (BATCH_INFO*) pBatchInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pFindReplaceInfo;
```

## Parameters

`pBatchInfo`

Pointer to the [BATCH\_INFO structure](../structure/batch_info). This parameter can be NULL if no batch search is specified.

`pFindReplaceInfo`

Pointer to the [FIND\_REPLACE\_INFO structure](../structure/find_replace_info). If pBatchInfo is not NULL, this parameter can specify the array of FIND\_REPLACE\_INFO structures.

## Return Values

Returns S\_OK if the searched string is found, S\_FALSE if not found. However, if FLAG\_REPLACE\_ALL, FLAG\_FIND\_COUNT, FLAG\_FIND\_SELECT\_ALL, FLAG\_FIND\_BOOKMARK, or FLAG\_FIND\_EXTRACT is specified, S\_OK is returned even if the string is not found. Check the number of matches instead. The return value is a negative value if an error occurs. The negative value includes E\_ABORT if a user cancels the search, and E\_FAIL if a fatal error occurs. E\_FAIL is also returned if the `cbSize` member of a structure is not valid, or if a batch replace is specified without FLAG\_REPLACE\_ALL. E\_INVALIDARG is returned if the specified flags cannot be used together. E\_INVALIDARG is also returned if FLAG\_FIND\_SELECT\_ALL is specified and multiple selections are disabled. E\_NO\_SELECTION is returned if FLAG\_FIND\_SEL\_ONLY is specified and nothing is selected. In Fast View mode, if a string to replace with is specified, the return value is E\_NOTIMPL unless editing is enabled. E\_NOTIMPL is also returned if FLAG\_FIND\_INSERT\_COLUMN, FLAG\_FIND\_NUMBER\_RANGE, FLAG\_FIND\_FUZZY, or FLAG\_FIND\_LINK\_FILE is specified.

## Version

Supported on Version 15.7 or later.
