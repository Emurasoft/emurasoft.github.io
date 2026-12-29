# Editor\_ConvertCsv

轉換目前的文件的 CSV 格式。您能直接用該內嵌函式或明確地傳送 [EE\_CONVERT\_CSV](../message/ee_convert_csv) 訊息。

```cpp
HRESULT Editor_ConvertCsv( HWND hwnd, int iDestMode, UINT nFlags = 0, int nSepCount = 0, const int* pcxSepWidths = NULL );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDestMode`

指定要將目前的文件轉換成的 CSV 格式的索引。0 表示固定寬度的欄格式（非 CSV）。1 表示**自訂** 對話方塊的 **CSV 格式** 頁面上第一個定義的格式（預設情況下是「逗號分隔」）。

`nFlags`

您能指定一個以下值的組合。

| 值 | 含義 |
| --- | --- |
| CSV\_HALF\_WIDTH | 假定所有字元為半形字元以提高速度。 |
| CSV\_DISCARD\_UNDO | 丟棄復原資訊以提高速度。 |
| CSV\_TRUNCATE\_UNFIT | 如果字串長度超過欄寬，則截斷字串。支援 23.0 或之後的版本。 |
| CSV\_PROMPT\_INVALID | 如果偵測到無效格式，則發出警告。支援 23.0 或之後的版本。 |

`nSepCount`

如果目前的文件是非 CSV 文件，並且要將目前的固定欄寬的文件轉換為 CSV 文件，則此參數指定分隔符號數，並且它必須與在 `pcxSepWidths` 參數中指定的陣列大小相同。如果目前的文件是 CSV 文件，則會忽略此參數。

`pcxSepWidths`

如果 `nSepCount` 參數不是零，則指定表示分隔符號之間的寬度的整數陣列。

## 返回值

返回值是 HRESULT：如果訊息成功，為 S\_OK (0)，如果失敗，則為錯誤值。

在快速檢視模式中，返回值為 E\_NOTIMPL。

## 範例

以下範例會將 CSV 文件轉換為以 Tab 分隔的值 (TSV)。在預設設定中，第一個格式以逗號分隔，第二個格式以 Tab 分隔。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ConvertCsv( hwndView, 2 );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 19.8 或之後的版本。
