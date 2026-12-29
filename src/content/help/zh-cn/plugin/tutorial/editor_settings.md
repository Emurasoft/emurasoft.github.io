# EmEditor 的设置 (教程)

插件可以读取 EmEditor 的设置，例如一个制表符相当于多少个空格，也可以更改这些设置。 {{win}}

设置分为两类：

- [配置](../../howto/customize/config_select)的属性，例如制表符列数和行号。这些属性包含在结构 [`CCustomizeInfo`](../structure/customize_info) 中。
- **自定义** 对话框中的通用设置。

要保存你自己的插件的设置，请参阅[保存设置 (教程)](settings)。

## 读取配置的设置

下面的示例在状态栏上显示活动文档的制表符设置。

```cpp
// 读取配置的设置。如果没有此名称的配置，则返回 false。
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

- [`Editor_GetConfigW`](../macro/editor_getconfigw) 返回文档所使用的配置的名称。
- 指定 `EEREG_CONFIG` 时，`GetProfileBinary` 会读取该配置的设置。它返回字节数；如果没有该名称的配置，则返回 0。
- `SIZE_OF_CUSTOMIZE_INFO_OLD` 是可以用这种方法读取的部分的大小。其后的成员保持为空。该结构的页面列出了这些成员。

后面的示例也会使用函数 `ReadConfig`。

## 使用文档的缩进

如果你的插件要插入多行文本，请按照用户的缩进方式进行缩进。下面的示例根据配置插入制表符或空格。

```cpp
// 返回增加一级缩进所需的文本。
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

设置随时可能改变，因此请在需要时读取。如果需要非常频繁地读取，请将设置保存在变量中，并在发生事件 `EVENT_CONFIG_CHANGED`、`EVENT_DOC_SEL_CHANGED` 和 `EVENT_FILE_OPENED` 时重新读取。请参阅[响应事件 (教程)](events)。

## 读取所有配置

下面的示例将所有配置的制表符列数写入输出栏。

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

[`Editor_EnumConfig`](../macro/editor_enumconfig) 依次返回所有名称。每个名称以空字符结尾，列表以空名称结尾。

## 更改配置

最好的方法是使用宏。宏的 [`Config`](../../macro/config/index) 对象几乎为每项设置都提供了属性，并且会检查值和更新窗口。插件可以用 [`Editor_RunMacro`](../macro/editor_runmacro) 运行宏。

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

该更改会应用于使用此配置的所有文档。[配置的所有设置](../../macro/config/settings_list)列出了这些属性。

你也可以更改并写入该结构，然后调用 [`Editor_LoadConfigW`](../macro/editor_loadconfigw)。下面的示例显示或隐藏行号。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );

	CCustomizeInfo cust;
	if( !ReadConfig( this, szConfig, cust ) )  return;
	cust.m_byteShowLineNum ^= LINE_NUM_SHOW;   // 显示或隐藏行号
	WriteProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD, false );
	Editor_LoadConfigW( hwndView, szConfig );   // EmEditor 的窗口使用新的设置
}
```

写入结构之前，请务必先读取它。如果写入一个新的空结构，该配置的所有其他设置都会丢失。

如果只想暂时更改一个文档，请不要更改配置。许多命令都可以做到这一点，例如 `EEID_WRAP_BY_WINDOW`。请参阅[运行命令和宏 (教程)](commands)。

## 读取通用设置

下面的示例显示 EmEditor 会记住多少个最近使用的文件。

```cpp
static int GetCommonSetting( HWND hwndView, LPCWSTR pszName )
{
	DWORD dw = 0;
	DWORD cb = sizeof( dw );
	if( Editor_RegQueryValue( hwndView, EEREG_COMMON, NULL, pszName, REG_DWORD, (LPBYTE)&dw, &cb, 0 ) != ERROR_SUCCESS ){
		// 从未更改过该设置：获取默认值。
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

只有在用户更改设置之后，EmEditor 才会保存该设置。在此之前，`REG_QUERY_DEFAULT` 会返回默认值。请参阅 [Editor\_RegQueryValue](../macro/editor_regqueryvalue)。

要查找设置的名称，请用[导入导出向导命令](../../cmd/tools/import_export)将设置导出到注册表文件，然后在 EmEditor 中打开该文件。

## 另请参阅

- [CCustomizeInfo 类](../structure/customize_info)
- [保存设置 (教程)](settings)
- [运行命令和宏 (教程)](commands)
- [自定义](../../howto/customize/index)
