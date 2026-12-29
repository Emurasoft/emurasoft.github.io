# EE\_EDIT\_TEMP

把臨時文字作為一個新文件開啟，或啟用、儲存或關閉已存在的臨時文字。您能明確地傳送該訊息或用 [Editor\_ActivateTemp](../macro/editor_activatetemp)， [Editor\_CloseTemp](../macro/editor_closetemp)，
[Editor\_EditTemp](../macro/editor_edittemp)，或 [Editor\_SaveTemp](../macro/editor_savetemp) 內嵌函式。

```cpp
EE_EDIT_TEMP
wParam = 0;
lParam = (LPARAM) (TEMP_INFO*) pTI;
```

## 參數

`pTI`

指標指向 [TEMP\_INFO](../structure/temp_info) 結構。

## 返回值

返回值是新文件的 ID，如果失敗或指定了 TEMP\_INFO\_NO\_ID，則為 0。然而，當關閉一個臨時文字時，不使用返回值。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
