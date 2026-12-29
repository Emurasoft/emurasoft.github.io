# EE\_MANAGE\_DUPLICATES

刪除重複行或將其設為書籤。您可以明確地傳送該訊息或用 [Editor\_ManageDuplicates](../macro/editor_manageduplicates) 內嵌函式。

```cpp
EE_MANAGE_DUPLICATES
wParam = 0;
lParam = (LPARAM) (MANAGE_DUPLICATES_INFO*) pManageDuplicatesInfo;
```

## 參數

`pManageDuplicatesInfo`

指標指向 [MANAGE\_DUPLICATES\_INFO](../structure/manage_duplicates_info) 結構。

## 返回值

返回 HRESULT 值。0 或正值表示成功，負值表示失敗。如果沒有任何變更 (例如因為文件已套用篩選)，返回值為 S\_FALSE。在快速檢視模式中，如果指定了 MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY，或要刪除行但未啟用編輯，返回值為 E\_NOTIMPL。

## 版本

支援 EmEditor Professional Version 16.4 或之後的版本。
