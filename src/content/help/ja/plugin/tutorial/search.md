# 検索、置換する (チュートリアル)

プラグインでは、EmEditor の検索機能を使用できます。非常に大きなファイルでも高速で、正規表現も使用できます。 {{win}}

## 文書全体を置換する

次の例では、正規表現を使用して、すべての行の末尾の空白とタブを削除し、置換した数を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT64 nCount = 0;
	const HRESULT hr = Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"[ \\t]+$", L"", &nCount, NULL );
	if( FAILED( hr ) )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"%llu lines were changed.", nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

フラグは、\[置換\] ダイアログ ボックスのオプションに対応します。主なフラグは次のとおりです。

| フラグ | 説明 |
| --- | --- |
| `FLAG_FIND_CASE` | 大文字と小文字を区別します。 |
| `FLAG_FIND_ONLY_WORD` | 単語のみを検索します。 |
| `FLAG_FIND_REG_EXP` | 正規表現を使用します。 |
| `FLAG_FIND_ESCAPE` | `\n` や `\t` などのエスケープ シーケンスを使用します。 |
| `FLAG_REPLACE_SEL_ONLY` | 選択範囲だけを置換します。 |
| `FLAG_REPLACE_ALL` | 一致する文字列をすべて置換します。 |
| `FLAG_FIND_NO_PROMPT` | 何も見つからなくてもメッセージを表示しません。 |

C++ の文字列では、円記号 (バックスラッシュ) を 2 つ続けて書く必要があります。正規表現 `\d+` は、`L"\\d+"` と書きます。

## 次の一致する文字列に移動する

次の例では、次の `TODO` を選択します。最後まで検索すると、先頭に戻って検索します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_FindW( hwndView, FLAG_FIND_NEXT | FLAG_FIND_CASE | FLAG_FIND_AROUND | FLAG_FIND_NO_PROMPT, L"TODO" ) ){
		Editor_SetStatusW( hwndView, L"No TODO was found." );
	}
}
```

## プラグインの文字列を検索する

文書にない文字列に対しても、正規表現を使用できます。

次の例では、選択した文字列に含まれるすべての数値を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 何も選択されていない
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::wstring str;
	LPCWSTR pszStart = NULL, pszEnd = NULL, pszNext = buf.data();
	do {
		FIND_REGEX_INFO fri = { 0 };
		fri.cbSize = sizeof( fri );
		fri.pszRegex = L"\\d+";
		fri.pszText = pszNext;
		fri.ppszStart = &pszStart;
		fri.ppszEnd = &pszEnd;
		fri.ppszNext = &pszNext;
		if( !Editor_FindRegex( hwndView, &fri ) )  break;
		str.append( pszStart, pszEnd );
		str += L"\n";
	} while( pszNext != NULL && *pszNext );
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

## ファイルを検索する

[`Editor_FindInFiles`](../macro/editor_findinfiles) は、開いていないファイルを検索します。EmEditor は一致した箇所をアクティブな文書の代わりに表示するため、この例では最初に新しい文書を作成します。メンバー `nTotalCount` は、一致した数を返します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_CASE | FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	gi.pszFind = L"TODO";
	gi.pszPath = L"C:\\Projects\\*.txt";
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );   // 結果はアクティブな文書を置き換える
	if( !Editor_FindInFiles( m_hWnd, &gi ) )  return;   // ユーザーが検索を中止した

	WCHAR sz[80];
	swprintf_s( sz, L"%I64u matches", gi.nTotalCount );
	Editor_SetStatusW( m_hWnd, sz );
}
```

検索が終わると、一致した箇所を表示する文書がアクティブな文書になります。この文書を処理するには、`m_hWnd` を使用してください。各行には、パス、行番号、その行の文字列が表示されます。検索するフォルダーとファイルの種類は、`pszPath` に指定します。

## 関連項目

- [Editor\_FindReplace](../macro/editor_findreplace)
- [Editor\_BatchFindReplace](../macro/editor_batchfindreplace)
- [Editor\_FindInFiles](../macro/editor_findinfiles)
- [正規表現構文](../../howto/search/search_regexp_syntax)
- [ブックマークとアウトラインを設定する (チュートリアル)](mark_text)
