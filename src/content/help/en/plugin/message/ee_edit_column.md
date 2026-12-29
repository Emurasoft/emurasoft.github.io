# EE\_EDIT\_COLUMN

Moves, copies, deletes, combines, or selects specified columns of the current CSV document. You can send this message explicitly or use the [Editor\_EditColumn](../macro/editor_editcolumn) inline function.

```cpp
EE_EDIT_COLUMN
wParam = (WPARAM)(EDIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## Parameters

`pInfo`

Specifies the pointer to the [EDIT\_COLUMN\_INFO](../structure/edit_column_info) structure. The flags of this structure specify the action, including combining columns using the first non-empty value (COLUMN\_COALESCE) and selecting columns (COLUMN\_SELECT or COLUMN\_SELECT\_NO\_HEADINGS).

## Return Values

The return value is S\_OK if the message succeeds, S\_FALSE if the columns were not moved or copied (for example, `iColumnTo` is inside the range), or an error value if it fails.

In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled or the action selects columns.

## Version

Supported on Version 19.7 or later.
