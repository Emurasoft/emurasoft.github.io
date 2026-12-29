# EE\_SET\_COLUMN

在 CSV 模式中設定一欄文字。您能明確地傳送這條訊息或用 [Editor\_SetColumn](../macro/editor_setcolumn) 內嵌函式。

```cpp
EE_SET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## 參數

`pColumnStruct`

指標指向 [COLUMN\_STRUCT](../structure/column_struct) 結構。

## 返回值

如果成功，返回值為零或正數值，如果失敗，返回負數值。

在快速檢視模式中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 支援版本

支援 Version 16.7 或之後的版本。
