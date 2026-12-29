# EE\_GET\_COLUMN

在 CSV 模式中檢索一欄文字。您能明確地傳送這條訊息或用 [Editor\_GetColumn](../macro/editor_getcolumn) 內嵌函式。

```cpp
EE_GET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## 參數

`pColumnStruct`

指標指向 [COLUMN\_STRUCT](../structure/column_struct) 結構。

## 返回值

返回值是緩衝區的大小，包括如果成功檢索文字所需的終止 NULL 的字元數，或者如果失敗的負值。返回值可以大於檢索文字的確切大小。

## 支援版本

支援 Version 16.8 或之後的版本。
