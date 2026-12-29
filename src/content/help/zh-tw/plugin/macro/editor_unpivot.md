# Editor\_Unpivot

透過壓平合併 CSV 資料將欄轉換為列。您能直接用該內嵌函式或明確地傳送 [EE\_UNPIVOT](../message/ee_unpivot) 訊息。

結果會取代文件的文字。如果標題已關閉，第一行會作為標題使用。如果有作用中的篩選，則不會進行轉換。

```cpp
HRESULT Editor_Unpivot( HWND hwnd, LPCWSTR pszSelect, LPCWSTR pszAttrLabel, LPCWSTR pszValueLabel, int nFooter );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszSelect`

指定用於選擇要取消樞紐的欄的字串。例如，"2-5", "3-", "1,3,5"。此欄位不能為空。欄號從 1 開始。也可以指定欄的標題。

`pszAttrLabel`

指定要建立的屬性欄的標題標籤。標籤必須少於 MAX\_TOTAL\_LABEL (80) 個字元。

`pszValueLabel`

指定要建立的值欄的標題標籤。標籤必須少於 MAX\_TOTAL\_LABEL (80) 個字元。

`nFooter`

指定頁尾中的列數。頁尾列不會被轉換，並且會從文件中移除。

## 返回值

如果失敗，返回值為負值。

在 26.5.3 和更早的版本中，只要參數有效，即使轉換本身失敗，返回值也是 S\_OK。

在快速檢視模式中，返回值為 E\_NOTIMPL。

## 範例

以下範例會將表格的第 2 到 4 欄轉換為具有 `Month` 和 `Count` 欄的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Unpivot( hwndView, L"2-4", L"Month", L"Count", 0 );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 21.4 或之後的版本。
