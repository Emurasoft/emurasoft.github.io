# EE\_EDIT\_COLUMN

移動，複製，刪除，合併，或選擇目前的 CSV 文件中的指定欄。您能明確地傳送該訊息或用 [Editor\_EditColumn](../macro/editor_editcolumn) 內嵌函式。

```cpp
EE_EDIT_COLUMN
wParam = (WPARAM)(EDIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## 參數

`pInfo`

指定指標指向 [EDIT\_COLUMN\_INFO](../structure/edit_column_info) 結構。操作由該結構的旗標指定，其中包括用第一個非空值合併欄 (COLUMN\_COALESCE) 和選擇欄 (COLUMN\_SELECT 或 COLUMN\_SELECT\_NO\_HEADINGS)。

## 返回值

如果訊息成功，返回值為 S\_OK，如果欄沒有被移動或複製 (例如 `iColumnTo` 位於範圍內)，為 S\_FALSE，如果失敗，則為錯誤值。

在快速檢視模式中，除非已啟用編輯或該動作是選取欄，否則返回值為 E\_NOTIMPL。

## 版本

支援 EmEditor Professional 19.7 或之後的版本。
