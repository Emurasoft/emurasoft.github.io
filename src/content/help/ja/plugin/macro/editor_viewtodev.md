# Editor\_ViewToDev

表示座標をデバイス座標 (クライアント座標) に変換します。このインライン関数を使うか、または
[EE\_VIEW\_TO\_DEV メッセージ](../message/ee_view_to_dev) を直接送ることができます。

```cpp
void Editor_ViewToDev( HWND hwnd, POINT_PTR* pptView, POINT_PTR* pptDev );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptView`

表示座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`pptDev`

変換後のデバイス座標を受け取る [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。指定した値が無効の場合、または指定した値が画面の長方形から非常に離れている場合、この構造体の x または y の値は LONG\_PTR\_MIN または LONG\_PTR\_MAX になることがあります。

## 戻り値

戻り値は利用されません。

## 例

次の例では、カーソル位置にメニューを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptView, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &ptView );
	Editor_ViewToDev( hwndView, &ptView, &ptDev );
	POINT pt = { (LONG)ptDev.x, (LONG)ptDev.y };
	ClientToScreen( hwndView, &pt );

	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, 1, L"Insert \"Yes\"" );
	AppendMenuW( hMenu, MF_STRING, 2, L"Insert \"No\"" );
	const UINT nCmd = TrackPopupMenu( hMenu, TPM_RETURNCMD, pt.x, pt.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );
	if( nCmd == 1 )  Editor_InsertW( hwndView, L"Yes" );
	if( nCmd == 2 )  Editor_InsertW( hwndView, L"No" );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
