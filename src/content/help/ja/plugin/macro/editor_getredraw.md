# Editor\_GetRedraw

ウィンドウの再描画を行うかどうかのフラグを取得します。このインライン関数を使うか、または [EE\_GET\_REDRAW メッセージ](../message/ee_get_redraw) を直接送ることができます。

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

## 戻り値

再描画を行う状態では TRUE を、そうでなければ FALSE を返します。

## 例

次の例では、再描画がまだ停止されていない場合だけ停止し、最後に元の状態に戻します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bRedraw = Editor_GetRedraw( hwndView );
	if( bRedraw )  Editor_Redraw( hwndView, FALSE );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
	if( bRedraw )  Editor_Redraw( hwndView, TRUE );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 5.00 以上で利用できます。
