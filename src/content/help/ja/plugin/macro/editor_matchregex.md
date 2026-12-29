# Editor\_MatchRegex

文字列が指定した正規表現に一致するかどうかを調べます。このインライン関数を使うか、または [EE\_MATCH\_REGEX メッセージ](../message/ee_match_regex) を直接送ることができます。

```cpp
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO_EX* pMatchRegexInfo );
int Editor_MatchRegex( HWND hwnd, MATCH_REGEX_INFO* pMatchRegexInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pMatchRegexInfo`

[MATCH\_REGEX\_INFO\_EX 構造体](../structure/match_regex_info_ex)、または [MATCH\_REGEX\_INFO 構造体](../structure/match_regex_info) へのポインターを指定します。

## 戻り値

文字列全体が指定した正規表現に一致すると TRUE を返します。文字列の一部のみが一致する場合、または一致していないときは FALSE を返します。正規表現の構文に問題がある場合やその他の致命的なエラーの場合は、負の値を返します。

## 例

次の例では、カーソルのある行が `2026-12-28` のような日付かどうかを調べます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );

	MATCH_REGEX_INFO_EX mri = { 0 };
	mri.cbSize = sizeof( mri );
	mri.nFlags = FLAG_FIND_CASE;
	mri.pszRegex = L"^\\d{4}-\\d{2}-\\d{2}$";
	mri.pszText = buf.data();
	const int nResult = Editor_MatchRegex( hwndView, &mri );
	MessageBoxW( hwndView, nResult > 0 ? L"This is a date." : L"This is not a date.", L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 6.00 以上で利用できます。
