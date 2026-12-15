# EE\_REARRANGE\_COLUMNS

重排 CSV 欄。你能明確地發送該消息或用 [Editor\_RearrangeColumns](../macro/editor_rearrangecolumns) 內嵌函式。

```cpp
EE_REARRANGE_COLUMNS
wParam = (WPARAM) (REARRANGE_COLUMNS_INFO*)pInfo;
lParam = 0;
```

## 參數

`pInfo`

指定指針指向 [REARRANGE\_COLUMNS\_INFO](../structure/rearrange_columns_info) 結構。`cbSize` 成員必須為 sizeof(REARRANGE\_COLUMNS\_INFO)。

## 返回值

返回值是 HRESULT。如果消息成功，則返回值為 S\_OK (零)。如果消息失敗，則返回值為錯誤值。在快速檢視中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 版本

支持 EmEditor Professional v22.1 或之後的版本。
