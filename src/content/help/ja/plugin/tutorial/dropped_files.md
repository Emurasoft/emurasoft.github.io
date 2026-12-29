# ドロップされたファイルを処理する (チュートリアル)

ユーザーがウィンドウにファイルをドロップすると、EmEditor はそのファイルを開きます。プラグインでは、パスを挿入するなど、別の処理を行うことができます。 {{win}}

## EmEditor の代わりにファイルを受け取る

次の 2 つの関数を組み合わせて使用します。

1. EmEditor は、`UseDroppedFiles` で各プラグインに問い合わせます。1 つでも TRUE を返すプラグインがあると、EmEditor はファイルを開きません。
2. 次に、EmEditor は `EVENT_DROPPED` を送ります。`Editor_GetDroppedFile` は、ファイルのパスを返します。

次の例では、プラグインがオンの間、パスを挿入します。オンとオフは、ユーザーがメニューで切り替えます。

```cpp
static bool s_bInsertPaths = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bInsertPaths = !s_bInsertPaths;
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bInsertPaths;
	return TRUE;
}

BOOL CMyFrame::UseDroppedFiles( HWND hwndView )
{
	return s_bInsertPaths;   // TRUE: EmEditor はファイルを開かない
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_DROPPED ) || !s_bInsertPaths )  return;

	std::wstring str;
	const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
	for( UINT i = 0; i < nCount; i++ ){
		WCHAR szPath[MAX_PATH] = { 0 };
		if( Editor_GetDroppedFile( hwndView, i, szPath ) ){
			str += szPath;
			str += L"\n";
		}
	}
	Editor_InsertStringW( hwndView, str.c_str(), true );
}
```

クラスにある、FALSE を返す `UseDroppedFiles` 関数を、次の行に置き換えます。

```cpp
BOOL UseDroppedFiles( HWND hwndView );
```

`EVENT_DROPPED` は、`UseDroppedFiles` が FALSE を返した場合にも発生します。この場合、EmEditor もファイルを開きます。

## 一部のファイルだけを受け取る

`UseDroppedFiles` ではパスがわからないため、すべてのファイルをまとめて受け取るかどうかしか決められません。プラグインで一部のファイルだけが必要な場合は、その他のファイルをプラグインで開いてください。

次の例では、画像を Markdown のリンクとして挿入し、その他のファイルをすべて開きます。

```cpp
static bool IsImage( LPCWSTR pszPath )
{
	const std::wstring str = pszPath;
	const size_t i = str.rfind( L'.' );
	return i != std::wstring::npos && ( _wcsicmp( str.c_str() + i, L".png" ) == 0 || _wcsicmp( str.c_str() + i, L".jpg" ) == 0 );
}

BOOL CMyFrame::UseDroppedFiles( HWND hwndView )
{
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_DROPPED ) )  return;

	const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
	std::vector<std::wstring> aOthers;
	for( UINT i = 0; i < nCount; i++ ){
		WCHAR szPath[MAX_PATH] = { 0 };
		if( !Editor_GetDroppedFile( hwndView, i, szPath ) )  continue;
		if( IsImage( szPath ) ){
			const std::wstring str = std::wstring( L"![](" ) + szPath + L")\n";
			Editor_InsertStringW( hwndView, str.c_str(), true );
		}
		else {
			aOthers.push_back( szPath );
		}
	}
	for( const std::wstring& str : aOthers ){   // ほかのファイルはプラグインで開く必要がある
		LOAD_FILE_INFO_EX lfi = { 0 };
		lfi.cbSize = sizeof( lfi );
		lfi.nCP = CODEPAGE_UTF8;
		lfi.bDetectUnicode = TRUE;
		lfi.bDetectUTF8 = TRUE;
		lfi.nFlags = LFI_ALLOW_NEW_WINDOW;
		Editor_LoadFileW( hwndView, &lfi, str.c_str() );
	}
}
```

## 関連項目

- [Editor\_GetDroppedFile](../macro/editor_getdroppedfile)
- [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files)
- [イベントに応答する (チュートリアル)](events)
