# メッセージと結果を表示する (チュートリアル)

メッセージ ボックスを表示すると、ユーザーの作業が中断されます。多くのメッセージには、もっと適した表示場所があります。 {{win}}

## ステータス バー

次の例では、ステータス バーに警告を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

## アウトプット バー

複数の行がある結果には、アウトプット バーを使用します。

次の例では、アウトプット バーに 1 行を書き込み、アウトプット バーを開きます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

アウトプット バーの行が `C:\folder\file.txt(12): text` の形式の場合、ユーザーはその行をダブルクリックして、該当する行に移動できます。

## ツール チップ

次の例では、カーソル位置にツール チップを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	TIP_INFO ti = { 0 };
	ti.cbSize = sizeof( ti );
	ti.pszTip = L"This is a tooltip.";
	ti.nFlags = SHOW_TIP_CURRENT_CARET;
	Editor_ShowTip( hwndView, &ti );
}
```

## 新しい文書

長い結果は、新しい文書として開きます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strResult = L"Name,Count\nApple,3\n";
	Editor_EditTemp( hwndView, strResult.c_str(), L"Result", L"", L"Text", CODEPAGE_UTF8, NULL, TEMP_INFO_NO_ID );
}
```

## 関連項目

- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [カスタム バーを作成する (チュートリアル)](custom_bar)
- [ほかのプログラムを実行する (チュートリアル)](external_program)
- [クリップボードとその履歴を使用する (チュートリアル)](clipboard)
