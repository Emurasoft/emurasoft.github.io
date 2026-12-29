# EmEditor の設定を取得、変更する (チュートリアル)

プラグインは、タブの桁数など、EmEditor の設定を読み取ることができます。設定を変更することもできます。 {{win}}

設定には、次の 2 種類があります。

- [構成](../../howto/customize/config_select)のプロパティ。タブの桁数や行番号などの設定です。[`CCustomizeInfo`](../structure/customize_info) 構造体に含まれています。
- \[カスタマイズ\] ダイアログ ボックスの共通の設定。

プラグイン独自の設定を保存する方法については、[設定を保存する (チュートリアル)](settings)を参照してください。

## 構成の設定を読み取る

次の例では、アクティブな文書のタブの設定をステータス バーに表示します。

```cpp
// 構成の設定を読み取る。その名前の構成がない場合は false を返す。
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

- [`Editor_GetConfigW`](../macro/editor_getconfigw) は、文書で使用している構成の名前を返します。
- `GetProfileBinary` に `EEREG_CONFIG` を指定すると、その構成の設定を読み取ります。戻り値はバイト数です。その名前の構成がない場合は 0 を返します。
- `SIZE_OF_CUSTOMIZE_INFO_OLD` は、この方法で読み取れる部分のサイズです。それより後のメンバーは空のままです。該当するメンバーの一覧は、構造体のページにあります。

以降の例でも、この `ReadConfig` 関数を使用します。

## 文書のインデントに合わせる

プラグインで複数行の文字列を挿入する場合は、ユーザーと同じ方法でインデントしてください。次の例では、構成に応じて、タブまたは空白を挿入します。

```cpp
// 1 段階深いインデントの文字列を返す。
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

設定はいつでも変更される可能性があるため、必要になった時に読み取ってください。頻繁に必要な場合は、変数に保存しておき、`EVENT_CONFIG_CHANGED`、`EVENT_DOC_SEL_CHANGED`、`EVENT_FILE_OPENED` の各イベントが発生した時に読み取り直します。[イベントに応答する (チュートリアル)](events)を参照してください。

## すべての構成を読み取る

次の例では、すべての構成のタブの桁数をアウトプット バーに書き込みます。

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

[`Editor_EnumConfig`](../macro/editor_enumconfig) は、すべての名前を続けて返します。それぞれの名前はヌル文字で終わり、空の名前が一覧の終わりを示します。

## 構成を変更する

最も良い方法は、マクロを使用することです。マクロの [`Config`](../../macro/config/index) オブジェクトには、ほとんどすべての設定に対応するプロパティがあり、値の確認とウィンドウの更新も行われます。プラグインからは、[`Editor_RunMacro`](../macro/editor_runmacro) でマクロを実行できます。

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

変更は、この構成を使用しているすべての文書に適用されます。プロパティの一覧については、[構成のすべての設定](../../macro/config/settings_list)を参照してください。

構造体を変更して書き込み、[`Editor_LoadConfigW`](../macro/editor_loadconfigw) を呼び出す方法もあります。次の例では、行番号の表示と非表示を切り替えます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );

	CCustomizeInfo cust;
	if( !ReadConfig( this, szConfig, cust ) )  return;
	cust.m_byteShowLineNum ^= LINE_NUM_SHOW;   // 行番号の表示と非表示を切り替える
	WriteProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD, false );
	Editor_LoadConfigW( hwndView, szConfig );   // EmEditor のすべてのウィンドウに新しい設定を反映する
}
```

構造体は、必ず読み取ってから書き込んでください。新しい空の構造体を書き込むと、構成のほかの設定がすべて失われます。

1 つの文書だけを一時的に変更する場合は、構成を変更しないでください。`EEID_WRAP_BY_WINDOW` など、多くのコマンドで文書だけを変更できます。[コマンドとマクロを実行する (チュートリアル)](commands)を参照してください。

## 共通の設定を読み取る

次の例では、EmEditor が記憶する最近使ったファイルの数を表示します。

```cpp
static int GetCommonSetting( HWND hwndView, LPCWSTR pszName )
{
	DWORD dw = 0;
	DWORD cb = sizeof( dw );
	if( Editor_RegQueryValue( hwndView, EEREG_COMMON, NULL, pszName, REG_DWORD, (LPBYTE)&dw, &cb, 0 ) != ERROR_SUCCESS ){
		// 一度も変更されていないので、既定値を取得する。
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

EmEditor は、ユーザーが変更した設定だけを保存します。変更されていない設定については、`REG_QUERY_DEFAULT` を指定すると既定値が返されます。[Editor\_RegQueryValue](../macro/editor_regqueryvalue) を参照してください。

設定の名前を調べるには、[\[インポートとエクスポート\] コマンド](../../cmd/tools/import_export)で設定をレジストリ ファイルにエクスポートし、そのファイルを EmEditor で開きます。

## 関連項目

- [CCustomizeInfo クラス](../structure/customize_info)
- [設定を保存する (チュートリアル)](settings)
- [コマンドとマクロを実行する (チュートリアル)](commands)
- [各種設定](../../howto/customize/index)
