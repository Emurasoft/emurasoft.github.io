# Editor\_RearrangeColumns

重排 CSV 欄。您能直接用該內嵌函式或明確地發送 [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 消息。

```cpp
HRESULT Editor_RearrangeColumns( HWND hwnd, UINT nColumnArraySize, const int* piColumn );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nColumnArraySize`

指定在 `piColumn` 參數中指定的欄數。

`piColumn`

指定一個整數陣列，指示要重新排列的欄的順序。例如，"0, 2, 4" 表示結果將包括原始 CSV 文件的第一欄、第三欄和第五欄。

## 返回值

返回值是 HRESULT。如果消息成功，則返回值為 S\_OK (零)。如果消息失敗，則返回值為錯誤值。在快速檢視中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 支援版本

支援 EmEditor Professional v22.1 或之後的版本。
