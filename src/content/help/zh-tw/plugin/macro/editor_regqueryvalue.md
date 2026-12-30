# Editor\_RegQueryValue

根據 EmEditor 的設定，從登錄或一個 INI 檔案中檢索指定值的資料。您能直接用該內嵌函式或明確地傳送 [EE\_REG\_QUERY\_VALUE](../message/ee_reg_query_value) 訊息。

```cpp
LONG Editor_RegQueryValue( HWND hwnd, DWORD dwKey, LPCWSTR pszConfig, LPCWSTR pszValue, DWORD dwType, BYTE* lpData, DWORD* lpcbData, DWORD dwFlags );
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

指定要檢索的值的名稱。

`dwType`

用下列值之一來指定 lpData 參數指向的資料類型。

| 值 | 含義 |
| --- | --- |
| REG\_BINARY | 任何形式的二進位資料。 |
| REG\_DWORD | 一個 32 位元的數字。 |
| REG\_QWORD | 一個 64 位元的數字。 |
| REG\_SZ | 一個以 null 結尾的 Unicode 字串。 |

`lpData`

一個指標指向接收指定值的資料的緩衝區。只有當資料是 REG\_BINARY 類型，並且以 EE\_REG\_VARIABLE\_SIZE 儲存時，這個參數才可以是 NULL。此時，lpcbData 的變數會接收資料的大小。

`lpcbData`

一個指標指向一個變數，這個變數以位元組為單位表示由 lpData 參數指定的緩衝區的大小。如果設定儲存在登錄中，函式返回時，這個變數包含被複製到 lpData 的資料大小。如果設定儲存在 INI 檔案中，這個變數不會被變更，而且對於 REG\_BINARY，它必須與儲存的資料的大小完全相同。對於 INI 檔案中的 REG\_SZ，緩衝區容納不下的文字會被截斷，但返回值仍為 ERROR\_SUCCESS。

`dwFlags`

指定 0 或下列值。

| 值 | 含義 |
| --- | --- |
| REG\_QUERY\_DEFAULT | 檢索預設值而非目前的值。只有在 `dwKey` 為 EEREG\_COMMON 且 `dwType` 為 REG\_DWORD 時才支援。支援 25.1.3 或之後的版本。 |

## 返回值

如果訊息成功，返回值是 ERROR\_SUCCESS。

如果訊息不成功，返回值是一個在 Winerror.h 中被定義的非零的錯誤代碼。

## 範例

以下範例會計算外掛程式的執行次數。關閉 EmEditor 之後，次數仍會保留。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPlugin[MAX_PATH];
	if( !GetModuleFile( szPlugin ) )  return;

	DWORD dwCount = 0;
	DWORD cb = sizeof( dwCount );
	if( Editor_RegQueryValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Count", REG_DWORD, (BYTE*)&dwCount, &cb, 0 ) != ERROR_SUCCESS ){
		dwCount = 0;   // 該值尚不存在
	}
	dwCount++;
	Editor_RegSetValue( hwndView, EEREG_EMEDITORPLUGIN, szPlugin, L"Count", REG_DWORD, (const BYTE*)&dwCount, sizeof( dwCount ), 0 );

	WCHAR sz[80];
	swprintf_s( sz, L"This plug-in was run %u times.", dwCount );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
