# Editor\_AutoFill

對 CSV 文件執行自動填滿或快速填入操作。您能直接用該內嵌函式或明確地傳送 [EE\_AUTOFILL](../message/ee_autofill) 訊息。

```cpp
HRESULT Editor_AutoFill( HWND hwnd, AUTOFILL_INFO* pInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pInfo`

指標指向 [AUTOFILL\_INFO](../structure/autofill_info) 結構。

## 返回值

如果訊息成功，則返回值可以是以下值的組合。返回值 0 意味著訊息無法檢測到模式以完成自動填滿或快速填入操作。負值表示訊息失敗。文件必須處於 CSV 儲存格選取模式，否則返回值為 E\_FAIL。如果 `pInfo` 為 NULL 或其 `cbSize` 成員無效，返回值為 E\_INVALIDARG。在快速檢視模式中，返回值為 E\_NOTIMPL。

| 值 | 含義 |
| --- | --- |
| S\_FILL\_COPY | 將來源範圍中的值複製到目標範圍，必要時重複。 |
| S\_FILL\_SERIES | 將來源範圍中的值作為一數列延伸到目標範圍。 |
| S\_FILL\_FLASH | 執行快速填入操作，即根據檢測到的模式將來源範圍中的值延伸到目標範圍。該旗標僅適用於垂直方向。 |

## 範例

以下範例會以從第一個儲存格開始的數列，填滿 CSV 文件第 2 到 6 行的第一欄。文件必須處於儲存格選取模式。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_CELL_MODE, TRUE );
	AUTOFILL_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	ai.ptSrcCellStart = { 0, 0 };
	ai.ptSrcCellEnd = { 0, 0 };
	ai.ptDestCellStart = { 0, 1 };
	ai.ptDestCellEnd = { 0, 5 };
	ai.dwFlags = FLAG_FILL_SERIES;
	ai.nIncrement = 1;
	Editor_AutoFill( hwndView, &ai );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 17.5 或之後的版本。
