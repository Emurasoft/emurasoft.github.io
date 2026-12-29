# Settings of EmEditor (Tutorial)

A plug-in can read the settings of EmEditor, for example how many spaces a tab has. It can also change them. {{win}}

There are two groups of settings:

- The properties of a [configuration](../../howto/customize/config_select), such as the tab columns and the line numbers. The structure [`CCustomizeInfo`](../structure/customize_info) contains them.
- The common settings of the **Customize** dialog box.

To save the settings of your own plug-in, see [Saving Settings (Tutorial)](settings).

## Read the Settings of a Configuration

This example shows the tab settings of the active document on the status bar.

```cpp
// Reads the settings of a configuration. Returns false if there is no configuration with this name.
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

- [`Editor_GetConfigW`](../macro/editor_getconfigw) returns the name of the configuration that the document uses.
- `GetProfileBinary` with `EEREG_CONFIG` reads the settings of that configuration. It returns the number of bytes, or 0 if there is no configuration with this name.
- `SIZE_OF_CUSTOMIZE_INFO_OLD` is the size of the part that you can read in this way. The members after it stay empty. The page of the structure lists them.

The next examples use the function `ReadConfig` again.

## Use the Indentation of the Document

If your plug-in inserts text of several lines, indent it as the user does. This example inserts a tab or spaces, depending on the configuration.

```cpp
// Returns the text for one more level of indentation.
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

The settings can change at any time. Read them when you need them. If this happens very often, keep them in a variable, and read them again at the events `EVENT_CONFIG_CHANGED`, `EVENT_DOC_SEL_CHANGED`, and `EVENT_FILE_OPENED`. See [Responding to Events (Tutorial)](events).

## Read All Configurations

This example writes the tab columns of all configurations to the Output bar.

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

[`Editor_EnumConfig`](../macro/editor_enumconfig) returns all names, one after the other. A null character ends each name, and an empty name ends the list.

## Change a Configuration

The best way is a macro. The object [`Config`](../../macro/config/index) of the macros has a property for almost every setting, checks the values, and updates the windows. A plug-in can run a macro with [`Editor_RunMacro`](../macro/editor_runmacro).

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

The change applies to all documents that use this configuration. [All Settings of a Configuration](../../macro/config/settings_list) lists the properties.

You can also change the structure, write it, and then call [`Editor_LoadConfigW`](../macro/editor_loadconfigw). This example shows or hides the line numbers.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );

	CCustomizeInfo cust;
	if( !ReadConfig( this, szConfig, cust ) )  return;
	cust.m_byteShowLineNum ^= LINE_NUM_SHOW;   // shows or hides the line numbers
	WriteProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD, false );
	Editor_LoadConfigW( hwndView, szConfig );   // the windows of EmEditor use the new settings
}
```

Always read the structure before you write it. If you write a new, empty structure, all other settings of the configuration are lost.

If you want to change only one document for a short time, do not change the configuration. Many commands do this, for example `EEID_WRAP_BY_WINDOW`. See [Running Commands and Macros (Tutorial)](commands).

## Read a Common Setting

This example shows how many recent files EmEditor remembers.

```cpp
static int GetCommonSetting( HWND hwndView, LPCWSTR pszName )
{
	DWORD dw = 0;
	DWORD cb = sizeof( dw );
	if( Editor_RegQueryValue( hwndView, EEREG_COMMON, NULL, pszName, REG_DWORD, (LPBYTE)&dw, &cb, 0 ) != ERROR_SUCCESS ){
		// It was never changed: get the default value.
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

EmEditor saves a setting only when the user changes it. Until then, `REG_QUERY_DEFAULT` returns the default value. See [Editor\_RegQueryValue](../macro/editor_regqueryvalue).

To find the name of a setting, export the settings to a registry file with the [Import and Export Wizard command](../../cmd/tools/import_export), and open the file in EmEditor.

## See Also

- [CCustomizeInfo Class](../structure/customize_info)
- [Saving Settings (Tutorial)](settings)
- [Running Commands and Macros (Tutorial)](commands)
- [Customize](../../howto/customize/index)
