# Editor\_RunMacro

執行一個巨集。您能直接用該內嵌函式或明確地傳送 [EE\_RUN\_MACRO](../message/ee_run_macro)
訊息。

```cpp
HRESULT Editor_RunMacro( HWND hwnd, UINT nFlags, UINT nDefMacroLang, LPCWSTR pszMacroFile, LPCWSTR pszText, const POINT_PTR* pptOrgPos, const POINT_PTR* pptCodePos, POINT_PTR* pptErrorPos, HGLOBAL* phstrResult );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

指定下列值之一，可以與 MACRO\_SYNC\_ONLY 組合。

| 值 | 含義 |
| --- | --- |
| RUN\_FILE | pszMacroFile 參數有效。 |
| RUN\_TEXT | pszText 參數有效。 |
| MACRO\_SYNC\_ONLY | 同步執行巨集。 |

`nDefMacroLang`

指定下列值之一。

| 值 | 含義 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 該巨集是 JScript。 |
| MACRO\_LANG\_V8 | 該巨集是 V8。 |
| MACRO\_LANG\_VBSCRIPT | 該巨集是 VBScript。 |
| MACRO\_LANG\_UNKNOWN | 該巨集語言未知。 |

`pszMacroFile`

指定您想要執行的巨集檔案的路徑以及名稱。

`pszText`

在記憶體上指定您想要執行的一段巨集文字。

`pptOrgPos`

指定巨集的原始位置。

`pptCodePos`

指定巨集的代碼位置。

`pptErrorPos`

接收巨集的錯誤位置。

`phstrResult`

接收巨集返回的輸出字串的控制代碼。在呼叫此函式之前，請將該變數初始化為 NULL。呼叫方負責使用 GlobalFree 函式來釋放該控制代碼。

## 返回值

返回值是下列值之一。

| 值 | 含義 |
| --- | --- |
| S\_OK | 巨集已執行。如果巨集中發生錯誤，EmEditor 會在對話方塊中顯示錯誤，返回值也是 S\_OK。 |
| S\_EDIT\_TEMP | 發生巨集錯誤，使用者在對話方塊中按一下 **編輯**，但原始碼不在文字檔案中。呼叫方應當開啟原始檔案，並按照 pptErrorPos 參數提供的資訊設定游標位置。 |
| E\_FAIL 或其他負值 | 無法執行巨集。 |

如果沒有指定 MACRO\_SYNC\_ONLY，函式可能會在巨集結束之前返回。此時不會返回錯誤位置和輸出字串。

## 範例

以下範例會執行 V8 巨集，排序文件中的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // 文字以換行字元結尾
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
