# Editor\_SaveTemp

一時テキストが変更されている場合に保存します。このインライン関数を使うか、または [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージを直接送ることができます。

```cpp
UINT Editor_SaveTemp( HWND hwnd, UINT nEditID );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nEditID`

保存したい一時テキストの ID を指定します。ID に 0 を指定しないでください。0 を指定すると、EmEditor は、代わりにウィンドウの最初の通常の文書を使用します。

## 戻り値

一時テキストが見つかった場合、戻り値はその一時テキストの ID (`nEditID`) です。それ以外の場合は 0 を返します。

## 例

次の例では、文字列を新しいタブで開き、プラグインをもう一度実行すると保存します。文字列が変更されている場合、その時に EmEditor は `EVENT_TEMP_SAVING` で文字列を送ります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_SaveTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == m_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			MessageBoxW( hwndView, pInfo->pszTempText, L"My Plug-in", MB_OK );
		}
	}
}
```

クラスに次の行を追加します。

```cpp
UINT m_nTempID = 0;
```

ID はウィンドウごとに異なるため、静的変数ではなく、クラスのメンバーにします。

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 9.00 以上で利用できます。
