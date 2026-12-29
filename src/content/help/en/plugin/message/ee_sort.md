# EE\_SORT

Sorts the document. You can send this message explicitly or use
the [Editor\_Sort](../macro/editor_sort) inline function.

```cpp
EE_SORT
wParam = 0;
lParam = (LPARAM) (SORT_INFO*) pSortInfo;
```

## Parameters

`pSortInfo`

Pointer to the [SORT\_INFO](../structure/sort_info) structure.

## Return Value

Returns S\_OK if the lines or columns were sorted, or S\_FALSE if nothing was sorted, for example because the document is filtered. A negative value means failure. The return value is E\_NO\_SELECTION if SORT\_SELECTION\_ONLY is specified and nothing is selected, and E\_INVALIDARG if `nNumOfColumns` is 0, or if a column is specified in a document that is not a CSV document. In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled.

## Version

Supported on EmEditor Professional Version 16.4 or later.
