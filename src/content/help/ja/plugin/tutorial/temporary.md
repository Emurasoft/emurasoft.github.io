# 一時的な文書を使用する (チュートリアル)

プラグインは、レポートや複数行の設定など、ファイルではない文字列を新しいタブで開くことができます。ユーザーは、そのタブでエディターのすべての機能を使用できます。 {{win}}

## レポートを表示する

次の例では、開いているすべての文書の一覧を表示します。EmEditor はこのタブを新規文書と同じように扱うため、ユーザーはファイルとして保存できます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Name\tLines\r\n";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szTitle[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_SHORT_TITLEW, (LPARAM)szTitle );
		str += szTitle;
		str += L"\t";
		str += std::to_wstring( Editor_DocGetLines( hwndView, hDoc, POS_LOGICAL_W ) );
		str += L"\r\n";
	}
	Editor_EditTemp( hwndView, str.c_str(), L"Report", L"", L"Text", CODEPAGE_UTF8, NULL, TEMP_INFO_NO_ID );
}
```

タイトルとアイコンのパスには、NULL を指定できません。既定値を使用する場合は、`L""` を指定します。

## 設定を編集する

`TEMP_INFO_NO_ID` を指定しない場合、文字列はプラグインが管理します。ユーザーが \[上書き保存\] を選択しても、EmEditor はファイルに書き込みません。代わりに、新しい文字列を付けて `EVENT_TEMP_SAVING` を送ります。

次の例では、プラグインの設定をタブで編集します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;   // まだ開いている

	std::wstring str = L"// Copyright (c)\r\n";
	const DWORD cb = (DWORD)GetProfileInt( L"HeaderSize", 0 );   // サイズ (バイト数)
	std::vector<WCHAR> buf( cb / sizeof( WCHAR ) + 1 );
	if( cb != 0 && GetProfileBinary( L"Header", (LPBYTE)buf.data(), cb ) == cb )  str = buf.data();
	POINT_PTR pt = { 0, 0 };
	m_nTempID = Editor_EditTemp( hwndView, str.c_str(), L"Header Text", L"", L"C++", CODEPAGE_UTF8, &pt );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_TEMP_SAVING ) )  return;

	const TEMP_INFO* pInfo = (const TEMP_INFO*)lParam;
	if( m_nTempID == 0 || pInfo->nID != m_nTempID )  return;   // 別のプラグインの文書
	if( pInfo->nFlags & TEMP_INFO_QUIT ){
		m_nTempID = 0;   // 文書が閉じられようとしている
	}
	else if( pInfo->pszTempText != NULL ){
		const DWORD cb = (DWORD)( ( wcslen( pInfo->pszTempText ) + 1 ) * sizeof( WCHAR ) );
		WriteProfileBinary( L"Header", (LPBYTE)pInfo->pszTempText, cb, false );
		WriteProfileInt( L"HeaderSize", (int)cb );
	}
}
```

クラスに次の行を追加します。

```cpp
UINT m_nTempID = 0;
```

ID はウィンドウごとに異なるため、静的変数ではなく、クラスのメンバーにします。

- `Editor_EditTemp` は、文書の ID を返します。`EVENT_TEMP_SAVING` はすべてのプラグインに送られるため、この ID をイベントの ID と比較してください。
- `TEMP_INFO_QUIT` は、文書が閉じられようとしていることを示します。その後、ID は無効になります。
- `pszTempText` は、イベントの間だけ有効です。後で必要な場合は、コピーしてください。

## 関連項目

- [Editor\_EditTemp](../macro/editor_edittemp)
- [TEMP\_INFO](../structure/temp_info)
- [設定を保存する (チュートリアル)](settings)
- [文書とファイルを処理する (チュートリアル)](documents)
