# Editor\_FindRegex

指定した文字列から、正規表現に一致する部分を検索します。このインライン関数を使うか、または [EE\_FIND\_REGEX メッセージ](../message/ee_find_regex) を直接送ることができます。

```cpp
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO_EX* pFindRegexInfo );
BOOL Editor_FindRegex( HWND hwnd, FIND_REGEX_INFO* pFindRegexInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pFindRegexInfo`

[FIND\_REGEX\_INFO\_EX 構造体](../structure/find_regex_info_ex)、または [FIND\_REGEX\_INFO 構造体](../structure/find_regex_info) へのポインターを指定します。

## 戻り値

指定した正規表現に一致する文字列が見つかると TRUE を返します。見つからないときは FALSE を返します。正規表現の構文に問題がある場合やその他の致命的なエラーの場合は、負の値を返します。

## 例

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
		if( Editor_FindRegex( hwndView, &fri ) <= 0 )  break;   // 見つからないか、エラー
		str.append( pszStart, pszEnd );
		str += L"\n";
	} while( pszNext != NULL && *pszNext );
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 6.00 以上で利用できます。
