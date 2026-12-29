# Editor\_RotateClip

クリップボード履歴の項目を回転させます。クリップボードの内容は、新しく最初になった項目に置換されます。このインライン関数を使うか、または [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを直接送ることができます。

Version 26.5.3 以前では、この関数を使用しないでください。移動する項目の文字列が壊れ、EmEditor が予期せず終了することがあります。代わりに、下の例のように、CI\_MOVE\_CLIP を指定して [EE\_CLIP\_HISTORY](../message/ee_clip_history) を送ってください。

```cpp
UINT Editor_RotateClip( HWND hwnd, int iDirection );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDirection`

回転の方向を指定します。正の値の場合、最初の (最も新しい) 項目がクリップボード履歴の末尾に移動します。負の値の場合、最後の項目が先頭に移動します。0 の場合、クリップボード履歴は変更されません。

## 戻り値

成功すると 1 を返します。クリップボード履歴が空の場合、または `iDirection` が 0 の場合は -1 を返します。

## 例

次の例では、クリップボード履歴の最初の項目を挿入し、CI\_MOVE\_CLIP を使用してその項目を最後に移動します。プラグインをもう一度実行すると、次の項目を挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, 0, &nFlags );
	if( nSize == (UINT)-1 )  return;   // 履歴は空
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, 0, &nFlags );
	Editor_InsertW( hwndView, ( std::wstring( buf.data() ) + L"\n" ).c_str(), true );

	UINT nCount = 1;   // 項目の数
	while( Editor_GetClip( hwndView, NULL, 0, nCount, &nFlags ) != (UINT)-1 )  nCount++;
	CLIP_INFO ci = { 0 };
	ci.cbSize = sizeof( ci );
	ci.nAction = CI_MOVE_CLIP;
	ci.iPos = 0;   // 最初の位置から
	ci.nFlags = nCount - 1;   // 最後の位置へ
	SendMessage( hwndView, EE_CLIP_HISTORY, 0, (LPARAM)&ci );
}
```

## バージョン

Version 9.00 以上で利用できます。
