# EE\_SPLIT\_COLUMN

分割目前的 CSV 文件的指定欄。您能明確地傳送該訊息或用 [Editor\_SplitColumn](../macro/editor_splitcolumn) 內嵌函式。

```cpp
EE_SPLIT_COLUMN
wParam = (WPARAM)(SPLIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## 參數

`pInfo`

指定指標指向 [SPLIT\_COLUMN\_INFO](../structure/split_column_info) 結構。

## 返回值

如果失敗，返回值為負。

在快速檢視模式中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 版本

支援 EmEditor Professional 19.9 或之後的版本。
