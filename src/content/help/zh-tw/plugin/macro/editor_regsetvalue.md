# Editor\_RegSetValue

根據 EmEditor 的設定，設一個值到登錄或一個 INI 檔案中。您能直接用該內嵌函式或明確地傳送 [EE\_REG\_SET\_VALUE](../message/ee_reg_set_value) 訊息。

```cpp
LONG Editor_RegSetValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, const BYTE* lpData, DWORD cbData, DWORD dwFlags );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`dwKey`

用下列值之一來指定一個機碼。EEREG\_CONFIG、EEREG\_EMEDITORPLUGIN 和 EEREG\_EMEDITORUSERS 需要 pszConfig 參數來指定機碼。

| 值 | 含義 |
| --- | --- |
| EEREG\_COMMON | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Common 或 eeCommon.ini\\\[Common\] |
| EEREG\_REGIST | HKEY\_CURRENT\_USER\\Software\\EmSoft\\Regist 或 eeCommon.ini\\\[Regist\] |
| EEREG\_LM\_COMMON | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\EmEditor v3\\Common 或 eeLM.ini\\\[Common\] |
| EEREG\_LM\_REGIST | HKEY\_LOCAL\_MACHINE\\SOFTWARE\\EmSoft\\Regist 或 eeLM.ini\\\[Regist\] |
| EEREG\_CONFIG | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditor v3\\Config\\(pszConfig) 或 eeConfig.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORPLUGIN | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorPlugIns\\(pszConfig) 或 eePlugins.ini\\\[(pszConfig)\] |
| EEREG\_EMEDITORUSERS | HKEY\_CURRENT\_USER\\Software\\EmSoft\\EmEditorUsers\\(pszConfig) 或 eeUsers.ini\\\[(pszConfig)\] |

`pszConfig`

當 EEREG\_CONFIG、EEREG\_EMEDITORPLUGIN 或 EEREG\_EMEDITORUSERS 被選取時，用一個額外的字串來指定機碼。

`pszValue`

指定要被設定的值的名稱。如果該參數是 NULL 並且 dwType 參數是 REG\_SZ，dwKey 和 pszConfig 參數所指向的整個機碼，包括這個機碼內的所有項目，都會被刪除。

`dwType`

用下列值之一來指定 lpData 參數指向的資料類型。

| 值 | 含義 |
| --- | --- |
| REG\_BINARY | 任何形式的二進位資料。 |
| REG\_DWORD | 一個 32 位元的數字。 |
| REG\_QWORD | 一個 64 位元的數字。 |
| REG\_SZ | 一個以 null 結尾的 Unicode 字串。 |

`lpData`

被儲存的資料。對於 REG\_SZ 類型，字串必須是以 null 結尾。如果該參數是 NULL，由 pszValue 指定的值會被移除。在這種情況下，即使該值是其他類型，也請將 dwType 指定為 REG\_SZ，將 cbData 指定為 0。

`cbData`

由 lpData 參數指向的以位元組為單位的資訊大小。如果該資料是 REG\_SZ 類型，cbData 必須得包括終止空字元的大小。

`dwFlags`

如果二進位資料的大小可變，這個參數可以是 EE\_REG\_VARIABLE\_SIZE。否則的話，它必須是零。

## 返回值

如果訊息成功，返回值是 ERROR\_SUCCESS。

如果訊息不成功，返回值是一個在 Winerror.h 中被定義的非零錯誤代碼。

## 範例

以下範例會將字串儲存在 EmEditor 的設定中。框架函式 `GetModuleFile()` 會傳回外掛程式的名稱，此名稱會將其設定與其他外掛程式的設定區分開來。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPlugin[MAX_PATH];
	if( !GetModuleFile( szPlugin ) )  return;
	LPCWSTR pszValue = L"Hello";
	Editor_RegSetValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Greeting", REG_SZ, (const BYTE*)pszValue, (DWORD)( wcslen( pszValue ) + 1 ) * sizeof( WCHAR ), 0 );

	WCHAR sz[80] = { 0 };
	DWORD cb = sizeof( sz );
	Editor_RegQueryValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Greeting", REG_SZ, (BYTE*)sz, &cb, 0 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
