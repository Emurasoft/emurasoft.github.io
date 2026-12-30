# Editor\_RearrangeColumns

重排 CSV 欄。您能直接用該內嵌函式或明確地傳送 [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 訊息。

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

返回值是 HRESULT。如果訊息成功，則返回值為 S\_OK (零)。如果訊息失敗，則返回值為錯誤值。在快速檢視中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。如果某一行缺少任何一個指定的欄，則訊息失敗。在 26.5.3 和更早的版本中，訊息失敗時，該行之前的行已經重新排列；如果使用了篩選，隱藏的行也會被變更。

## 範例

以下範例會依序保留 CSV 文件的第三欄、第一欄和第二欄。欄的編號從 0 開始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int aColumns[] = { 2, 0, 1 };
	Editor_RearrangeColumns( hwndView, _countof( aColumns ), aColumns );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional v22.1 或之後的版本。
