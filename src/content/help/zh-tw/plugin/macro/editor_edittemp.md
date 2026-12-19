# Editor\_EditTemp

把臨時文字作為一個新文件開啟。您能直接用該內嵌函式或明確地傳送 [EE\_EDIT\_TEMP](../message/ee_edit_temp)
訊息。

```cpp
UINT Editor_EditTemp( HWND hwnd, LPCWSTR pszTempText, LPCWSTR pszTitle, LPCWSTR pszIconPath, LPCWSTR pszConfig, UINT nEncoding, const POINT_PTR* pptInitialCaret = NULL, UINT nFlags = 0 );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszTempText`

指定您想要作為一個新文件開啟的記憶體上的臨時文字。

`pszTitle`

指定新文件的標題。

`pszIconPath`

指定您想要用作新文件的圖示的路徑和檔案名稱。

`pszConfig`

指定新文件應使用的組態名稱。

`nEncoding`

指定檔案的編碼。編碼常數列在[「EmEditor 巨集參考：編碼常數」](../../macro/const/const_encoding)中。

`pptInitialCaret`

指定初始游標位置。

`nFlags`

指定以下值之一。

| 值 | 含義 |
| --- | --- |
| TEMP\_INFO\_OPEN | 開啟一個臨時文字檔案。 |
| TEMP\_INFO\_NO\_ID | 開啟一個臨時文字檔案，不設定 ID。使用此旗標開啟的文件可以在使用者選擇 **「檔案」** 功能表中的 **「另存新檔」** 時儲存到檔案中。 |

## 返回值

返回值是新文件的 ID。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
