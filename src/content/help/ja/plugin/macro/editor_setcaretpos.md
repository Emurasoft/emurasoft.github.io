# Editor\_SetCaretPos

カーソル位置を設定します。このインライン関数を使うか、または [EE\_SET\_CARET\_POS メッセージ](../message/ee_set_caret_pos) を直接送ることができます。

```cpp
void Editor_SetCaretPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLogical`

POS\_VIEW、POS\_LOGICAL\_\*、POS\_CELL\_\* の値のいずれかを指定します。POS\_SCROLL\_\* の値と組み合わせることができます。

| 定数 | 説明 |
| --- | --- |
| POS\_VIEW | 表示座標 |
| POS\_LOGICAL\_A | 論理座標 (2バイト文字を 2 と数えます) |
| POS\_LOGICAL\_W | 論理座標 (2バイト文字を 1 と数えます) |
| POS\_CELL\_LOGICAL | CSV セル単位 (論理座標) |
| POS\_CELL\_VIEW | CSV セル単位 (表示座標) |
| POS\_SCROLL\_ALWAYS | POS\_SCROLL\_CENTER または POS\_SCROLL\_TOP とともに使用します。新しいカーソル位置が既に表示されている場合でもスクロールします。Version 26.5.3 以前では、高速ビュー モードを除き、POS\_SCROLL\_CENTER とこのフラグを指定すると、カーソル位置がウィンドウの一番上に移動します。 |
| POS\_SCROLL\_CENTER | カーソル位置がウィンドウの中央になるようにします。 |
| POS\_SCROLL\_DONT\_CARE | カーソル位置はウィンドウ内のスクロールの量がもっとも少なくなる位置になります。 |
| POS\_SCROLL\_TOP | カーソル位置がウィンドウの最上部になるようにします。 |

位置はすべて 0 から始まります。POS\_CELL\_LOGICAL と POS\_CELL\_VIEW の場合、`x` は CSV の列、`y` は行です。

`pptPos`

カーソル位置を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、最後の行の先頭にカーソルを移動します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	pt.x = 0;
	pt.y = Editor_GetLines( hwndView, POS_LOGICAL_W ) - 1;
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 4.03 以上で利用できます。ただし、POS\_SCROLL\_DONT\_CARE、POS\_SCROLL\_CENTER、POS\_SCROLL\_TOP フラグは Version 6.00 で追加されました。POS\_SCROLL\_ALWAYS は Version 7.00.4 で追加されました。
