# エンコードと改行コードを処理する (チュートリアル)

プラグインでは、文字列は常に UTF-16 です。文書のエンコードは、EmEditor がファイルを開く時と保存する時にだけ使用されます。 {{win}}

## 文書のエンコードを変更する

次の例では、文書を Unicode サイン (BOM) なしの UTF-8 で保存します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_ENCODE, CODEPAGE_UTF8 );
	Editor_Info( hwndView, EI_SET_SIGNATURE, FALSE );
	Editor_SetModified( hwndView, TRUE );   // 変更されていない文書は保存されない
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

`EI_GET_ENCODE` は、現在のエンコードを返します。値の一覧については、[エンコード定数](../const/encoding)を参照してください。エンコードを指定してファイルを開く方法については、[文書とファイルを処理する (チュートリアル)](documents)を参照してください。

## すべての文字を保存できるかどうかを調べる

Windows-1252 やシフト JIS などのエンコードには、一部の文字しか含まれていません。次の `CanSave` 関数は、文字列を保存できるかどうかを調べます。ISO-2022-JP (50220) など、エスケープ シーケンスを使用するエンコードでは、保存できない文字を Windows が報告できないため、この関数は正しく動作しません。

```cpp
static bool CanSave( UINT nCP, const std::wstring& str )
{
	if( str.empty() || nCP == 54936 )  return true;   // GB18030 はすべての文字を含む
	if( nCP == CODEPAGE_ANSI )  nCP = GetACP();   // システム既定のエンコード
	if( nCP == CODEPAGE_UTF8 || nCP == CODEPAGE_UTF7 || nCP == CODEPAGE_UTF16LE || nCP == CODEPAGE_UTF16BE )  return true;   // すべての文字
	BOOL bUsed = FALSE;
	const int cb = WideCharToMultiByte( nCP, WC_NO_BEST_FIT_CHARS, str.c_str(), (int)str.length(), NULL, 0, NULL, &bUsed );
	return cb > 0 && !bUsed;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%d %d %d", CanSave( 1252, L"\u20ac" ), CanSave( 1252, L"\u3042" ), CanSave( 932, L"\u3042" ) );
	Editor_SetStatusW( hwndView, sz );
}
```

この例では、`1 0 1` と表示されます。Windows-1252 にはユーロ記号がありますが、日本語の文字はありません。シフト JIS には日本語の文字があります。

## 文字列を UTF-8 に変換する

プラグインで直接ファイルに書き込む場合や、サーバーに文字列を送る場合は、通常、UTF-8 が必要です。

```cpp
// ファイルに書き込む場合やサーバーに送る場合などのために、文字列を UTF-8 に変換する。
static std::string ToUtf8( const std::wstring& str )
{
	const int cb = WideCharToMultiByte( CP_UTF8, 0, str.c_str(), (int)str.length(), NULL, 0, NULL, NULL );
	std::string s( cb, 0 );
	WideCharToMultiByte( CP_UTF8, 0, str.c_str(), (int)str.length(), s.data(), cb, NULL, NULL );
	return s;
}

static std::wstring FromUtf8( const std::string& s )
{
	const int cch = MultiByteToWideChar( CP_UTF8, 0, s.c_str(), (int)s.length(), NULL, 0 );
	std::wstring str( cch, 0 );
	MultiByteToWideChar( CP_UTF8, 0, s.c_str(), (int)s.length(), str.data(), cch );
	return str;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::string s = ToUtf8( GetLine( hwndView, 0 ) );
	WCHAR sz[80];
	swprintf_s( sz, L"The first line has %Iu bytes in UTF-8.", s.length() );
	Editor_SetStatusW( hwndView, sz );
}
```

## 改行コードを変更する

`EI_GET_NEWLINE_CODE` は、`FLAG_CR_AND_LF`、`FLAG_CR_ONLY`、`FLAG_LF_ONLY`、`FLAG_NEWLINE_MIXED` のいずれかを返します。次の例では、すべての改行コードを LF に変更します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT | FLAG_FIND_SEPARATE_CRLF, L"\\r\\n|\\r", L"\\n", NULL, NULL );
}
```

`FLAG_FIND_SEPARATE_CRLF` は必ず指定してください。指定しない場合、EmEditor は CR と LF の組み合わせを 1 つの改行として扱うため、`\r` を検索しても何も見つかりません。

## 関連項目

- [文書とファイルを処理する (チュートリアル)](documents)
- [エンコード定数](../const/encoding)
- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
