# Editor\_GetSelEnd

選択テキストの終了位置を取得します。このインライン関数を使うか、または [EE\_GET\_SEL\_END](../message/ee_get_sel_end) メッセージを直接送ることができます。

```cpp
void Editor_GetSelEnd( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLogical`

次のうちのいずれかを指定します。

| 定数 | 説明 |
| --- | --- |
| POS\_VIEW | 表示座標 |
| POS\_LOGICAL\_A | 論理座標 (2バイト文字を 2 と数えます) |
| POS\_LOGICAL\_W | 論理座標 (2バイト文字を 1 と数えます) |
| POS\_CELL\_LOGICAL | CSV セル単位 (論理座標) |
| POS\_CELL\_VIEW | CSV セル単位 (表示座標) |

位置はすべて 0 から始まります。POS\_CELL\_LOGICAL と POS\_CELL\_VIEW の場合、`x` は CSV の列、`y` は行です。

`pptPos`

選択テキストの終了位置を表す [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。何も選択されていない場合は、カーソル位置が返されます。複数選択の場合は、最初の選択範囲の開始位置と最後の選択範囲の終了位置が返されます。それぞれの選択範囲を取得するには、[Editor\_GetMultiSel](editor_getmultisel) を使用してください。

セル選択モードで、選択されている最初のセルと最後のセルを取得するには、POS\_CELL\_LOGICAL または POS\_CELL\_VIEW を使用してください。他の値を指定すると、カーソル位置が返されます。

## 戻り値

戻り値は利用されません。

## 例

次の例では、選択範囲の末尾にカーソルを移動し、選択を解除します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
