# EE\_REPLACE\_IN\_FILESW

Replaces a Unicode string in multiple files in the specified path. You can
send this message explicitly or use the
[Editor\_ReplaceInFilesW](../macro/editor_replaceinfilesw) or [Editor\_BatchReplaceInFiles](../macro/editor_batchreplaceinfiles) inline function.

```cpp
EE_REPLACE_IN_FILESW
wParam = 0;
lParam = (LPARAM) (GREP_INFO_EX*) pGrepInfo;
```

Or

```cpp
EE_REPLACE_IN_FILESW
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
