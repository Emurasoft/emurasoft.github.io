# EE\_SORT

排序文件。您可以明確地傳送該訊息或用 [Editor\_Sort](../macro/editor_sort) 內嵌函式。

```cpp
EE_SORT
wParam = 0;
lParam = (LPARAM) (SORT_INFO*) pSortInfo;
```

## 參數

`pSortInfo`

指標指向 [SORT\_INFO](../structure/sort_info) 結構。

## 返回值

如果行或欄已排序，返回 S\_OK；如果沒有進行任何排序 (例如因為文件已套用篩選)，返回 S\_FALSE。負值表示失敗。如果指定了 SORT\_SELECTION\_ONLY 但沒有選取任何內容，返回值為 E\_NO\_SELECTION；如果 `nNumOfColumns` 為 0，或在非 CSV 文件中指定了欄，返回值為 E\_INVALIDARG。在快速檢視模式中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 版本

支援 EmEditor Professional Version 16.4 或之後的版本。
