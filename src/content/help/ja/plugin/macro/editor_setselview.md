# Editor\_SetSelView

選択テキストの開始位置と終了位置を設定します。このインライン関数を使うか、または [EE\_SET\_SEL\_VIEW メッセージ](../message/ee_set_sel_view) を直接送ることができます。

```cpp
void Editor_SetSelView( HWND hwnd, POINT_PTR* pptSelStart, POINT_PTR* pptSelEnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptSelStart`

選択テキストの開始位置を表す [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。位置は表示座標になります。

`pptSelEnd`

選択テキストの終了位置を表す [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。位置は表示座標になります。

## 戻り値

戻り値は利用されません。

## 例

次の例では、文書の最初の行を、改行コードを除いて選択します。位置は表示座標で指定します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;   // 最初の行 (0)
	POINT_PTR ptLogical = { (LONG_PTR)Editor_GetLineW( hwndView, &gli, NULL ) - 1, 0 };
	POINT_PTR ptStart = { 0, 0 };
	POINT_PTR ptEnd;
	Editor_LogicalToView( hwndView, &ptLogical, &ptEnd );   // タブは 1 文字だが、複数の桁になることがある
	Editor_SetSelView( hwndView, &ptStart, &ptEnd );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
