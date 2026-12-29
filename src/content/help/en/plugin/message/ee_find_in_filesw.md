# EE\_FIND\_IN\_FILESW

Searches for a Unicode string from multiple files in the specified path. The
list of searched files will be displayed in the current window. If the current
document is modified, displays the prompt message box whether to save the
changes to the current file. You can send this message explicitly or use the
[Editor\_FindInFiles](../macro/editor_findinfiles), [Editor\_FindInFilesW](../macro/editor_findinfilesw), or [Editor\_BatchFindInFiles](../macro/editor_batchfindinfiles) inline function.

If FLAG\_FIND\_OUTPUT, FLAG\_FIND\_OPEN\_DIRECT, or FLAG\_FIND\_OPEN\_FILTER is specified, the current document is not changed.

```cpp
EE_FIND_IN_FILESW
wParam = 0;
lParam = (LPARAM) (GREP_INFO_EX*) pGrepInfo;
```

Or

```cpp
EE_FIND_IN_FILESW
wParam = (WPARAM) (BATCH_GREP_INFO*) pBatchGrepInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pBatchArray;
```

## Parameters

`pGrepInfo`

If no batch search is specified, this parameter specifies a pointer to the [GREP\_INFO\_EX structure](../structure/grep_info_ex) or [GREP\_INFOW structure](../structure/grep_infow). Newer plug-ins should use the [GREP\_INFO\_EX structure](../structure/grep_info_ex).

`pBatchGrepInfo`

If a batch search is specified, this parameter specifies a pointer to the [BATCH\_GREP\_INFO structure](../structure/batch_grep_info).

`pBatchArray`

If a batch search is specified, this parameter specifies a pointer to the array of [FIND\_REPLACE\_INFO structures](../structure/find_replace_info).

## Return Value

Returns TRUE if successful, or FALSE if the user aborts or an error occurs.

## Version

Supported on EmEditor Professional Version 4.02 or later.
