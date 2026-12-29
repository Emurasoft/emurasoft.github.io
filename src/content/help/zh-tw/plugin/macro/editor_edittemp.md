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

指定您想要作為一個新文件開啟的記憶體上的臨時文字。不能指定 NULL。若要開啟空文件，請指定空字串 (`L""`)。

`pszTitle`

指定新文件的標題。不能指定 NULL。

`pszIconPath`

指定您想要用作新文件的圖示的路徑和檔案名稱。如果沒有圖示，請指定空字串 (`L""`)。不能指定 NULL。

`pszConfig`

指定新文件應使用的組態名稱。如果此值為 NULL 或組態不存在，則使用新檔案的組態。

`nEncoding`

指定檔案的編碼。編碼常數列在[「EmEditor 巨集參考：編碼常數」](../../macro/const/const_encoding)中。如果此值為 0，則使用新檔案的編碼。

`pptInitialCaret`

指定初始游標位置。

`nFlags`

指定以下值之一。

| 值 | 含義 |
| --- | --- |
| TEMP\_INFO\_OPEN | 開啟一個臨時文字。 |
| TEMP\_INFO\_NO\_ID | 開啟一個臨時文字，不設定 ID。使用此旗標開啟的文件可以在使用者選擇 **「檔案」** 功能表中的 **「另存新檔」** 時儲存到檔案中。標題和圖示會被忽略。支援 25.4.3 或之後的版本。 |

## 返回值

返回值是新文件的 ID，如果失敗或指定了 TEMP\_INFO\_NO\_ID，則為 0。

## 範例

以下範例會在新的索引標籤中開啟外掛程式的文字。使用者儲存文件時，EmEditor 不會寫入檔案，而是使用 `EVENT_TEMP_SAVING` 將文字傳送給外掛程式。

```cpp
static std::wstring s_strNote = L"Type a note here, and save it.";

void CMyFrame::OnCommand( HWND hwndView )
{
	// 如果文件仍然開啟，則顯示該文件。
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, s_strNote.c_str(), L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == m_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			s_strNote = pInfo->pszTempText;
			Editor_SetStatusW( hwndView, L"The note was saved." );
		}
	}
}
```

請將這一行加入類別：

```cpp
UINT m_nTempID = 0;
```

ID 只屬於一個視窗，因此它是類別的成員，而不是靜態變數。

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
