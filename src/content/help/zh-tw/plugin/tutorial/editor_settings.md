# EmEditor 的設定 (教學)

外掛程式可以讀取 EmEditor 的設定，例如一個 Tab 相當於多少個空格，也可以變更這些設定。 {{win}}

設定分為兩類：

- [組態](../../howto/customize/config_select)的屬性，例如 Tab 間距和行號。這些屬性包含在 [`CCustomizeInfo`](../structure/customize_info) 結構中。
- **自訂** 對話方塊中的共用設定。

若要儲存外掛程式本身的設定，請參閱[儲存設定 (教學)](settings)。

## 讀取組態的設定

以下範例會在狀態列上顯示使用中文件的 Tab 設定。

```cpp
// 讀取組態的設定。如果沒有此名稱的組態，則傳回 false。
static bool ReadConfig( CMyFrame* pFrame, LPCWSTR pszConfig, CCustomizeInfo& cust )
{
	return pFrame->GetProfileBinary( EEREG_CONFIG, pszConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD ) == SIZE_OF_CUSTOMIZE_INFO_OLD;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );

	CCustomizeInfo cust;
	if( !ReadConfig( this, szConfig, cust ) )  return;

	WCHAR sz[400];
	swprintf_s( sz, L"%s: tab columns %d, indent columns %d, %s", szConfig, cust.m_nTabSpace, cust.m_nIndentSpace, cust.m_bInsertSpacesTab ? L"spaces" : L"tabs" );
	Editor_SetStatusW( hwndView, sz );
}
```

- [`Editor_GetConfigW`](../macro/editor_getconfigw) 會傳回文件所使用的組態名稱。
- 使用 `EEREG_CONFIG` 呼叫 `GetProfileBinary`，可以讀取該組態的設定。此函式會傳回位元組數，如果沒有該名稱的組態，則傳回 0。
- `SIZE_OF_CUSTOMIZE_INFO_OLD` 是可以用這種方式讀取的部分的大小。之後的成員會保持空白。這些成員列於該結構的頁面。

接下來的範例會再次使用 `ReadConfig` 函式。

## 使用文件的縮排

如果外掛程式會插入多行文字，請使用與使用者相同的縮排方式。以下範例會根據組態插入 Tab 或空格。

```cpp
// 傳回增加一層縮排所需的文字。
static std::wstring GetIndent( CMyFrame* pFrame, HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	CCustomizeInfo cust;
	if( !ReadConfig( pFrame, szConfig, cust ) || !cust.m_bInsertSpacesTab )  return L"\t";
	return std::wstring( cust.m_nIndentSpace, L' ' );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = L"if( ) {\n" + GetIndent( this, hwndView ) + L"\n}";
	Editor_InsertStringW( hwndView, str.c_str(), true );
}
```

設定隨時可能變更，因此請在需要時才讀取。如果需要非常頻繁地讀取，請將設定保留在變數中，並在 `EVENT_CONFIG_CHANGED`、`EVENT_DOC_SEL_CHANGED` 和 `EVENT_FILE_OPENED` 事件傳送時重新讀取。請參閱[回應事件 (教學)](events)。

## 讀取所有組態

以下範例會將所有組態的 Tab 間距寫入輸出列。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumConfig( hwndView, NULL, 0 );
	std::vector<WCHAR> buf( cch + 1 );
	Editor_EnumConfig( hwndView, buf.data(), cch );

	std::wstring str;
	for( LPCWSTR p = buf.data(); *p; p += wcslen( p ) + 1 ){
		CCustomizeInfo cust;
		if( !ReadConfig( this, p, cust ) )  continue;
		str += p;
		str += L"\t" + std::to_wstring( cust.m_nTabSpace ) + L"\r\n";
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT );
}
```

[`Editor_EnumConfig`](../macro/editor_enumconfig) 會依序傳回所有名稱。每個名稱都以空字元結尾，而空的名稱表示清單結束。

## 變更組態

最好的方式是使用巨集。巨集的 [`Config`](../../macro/config/index) 物件幾乎為每個設定都提供了屬性，還會檢查值並更新視窗。外掛程式可以使用 [`Editor_RunMacro`](../macro/editor_runmacro) 執行巨集。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"const cfg = document.Config;\r\n"
		L"cfg.Indent.TabColumns = 4;\r\n"
		L"cfg.Indent.IndentColumns = 4;\r\n"
		L"cfg.Indent.InsertSpaces = true;\r\n"
		L"cfg.Save();\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

變更會套用到使用此組態的所有文件。如需屬性的清單，請參閱[組態的所有設定](../../macro/config/settings_list)。

您也可以變更結構並將其寫入，然後呼叫 [`Editor_LoadConfigW`](../macro/editor_loadconfigw)。以下範例會顯示或隱藏行號。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );

	CCustomizeInfo cust;
	if( !ReadConfig( this, szConfig, cust ) )  return;
	cust.m_byteShowLineNum ^= LINE_NUM_SHOW;   // 顯示或隱藏行號
	WriteProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD, false );
	Editor_LoadConfigW( hwndView, szConfig );   // EmEditor 的視窗會使用新的設定
}
```

寫入結構之前，請務必先讀取結構。如果寫入全新的空白結構，組態的其他所有設定都會遺失。

如果只想暫時變更一個文件，請不要變更組態。許多命令都可以做到這一點，例如 `EEID_WRAP_BY_WINDOW`。請參閱[執行命令和巨集 (教學)](commands)。

## 讀取共用設定

以下範例會顯示 EmEditor 記住多少個最近使用的檔案。

```cpp
static int GetCommonSetting( HWND hwndView, LPCWSTR pszName )
{
	DWORD dw = 0;
	DWORD cb = sizeof( dw );
	if( Editor_RegQueryValue( hwndView, EEREG_COMMON, NULL, pszName, REG_DWORD, (LPBYTE)&dw, &cb, 0 ) != ERROR_SUCCESS ){
		// 從未變更過：取得預設值。
		cb = sizeof( dw );
		Editor_RegQueryValue( hwndView, EEREG_COMMON, NULL, pszName, REG_DWORD, (LPBYTE)&dw, &cb, REG_QUERY_DEFAULT );
	}
	return (int)dw;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[100];
	swprintf_s( sz, L"Recent files: %d", GetCommonSetting( hwndView, L"MaxRecentFile" ) );
	Editor_SetStatusW( hwndView, sz );
}
```

只有在使用者變更設定時，EmEditor 才會儲存該設定。在此之前，`REG_QUERY_DEFAULT` 會傳回預設值。請參閱 [Editor\_RegQueryValue](../macro/editor_regqueryvalue)。

若要尋找設定的名稱，請使用[匯入匯出精靈命令](../../cmd/tools/import_export)將設定匯出到登錄檔，然後在 EmEditor 中開啟該檔案。

## 另請參閱

- [CCustomizeInfo 類別](../structure/customize_info)
- [儲存設定 (教學)](settings)
- [執行命令和巨集 (教學)](commands)
- [自訂](../../howto/customize/index)
