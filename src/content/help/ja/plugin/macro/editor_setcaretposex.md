# Editor\_SetCaretPosEx

カーソル位置を移動し、選択範囲を伸縮することもできます。このインライン関数を使うか、または [EE\_SET\_CARET\_POS メッセージ](../message/ee_set_caret_pos) を直接送ることができます。

```cpp
HRESULT Editor_SetCaretPosEx( HWND hwnd, int nLogical, POINT_PTR* pptPos, BOOL bExtend );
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

`bExtend`

省略可能。選択範囲を伸縮するかどうかを指定します。bExtend が TRUE
の場合、カーソルが指定する位置に移動しますが、選択範囲の最初の位置は変わりません。FALSE の場合、両方とも指定する位置に移動します。

## 戻り値

成功すると `S_OK` を返します。POS\_CELL\_LOGICAL または POS\_CELL\_VIEW が指定されていて、文書が CSV モードでない場合は `E_INVALIDARG` を返します。指定した行が存在しない場合、カーソルは移動しませんが、`S_OK` を返します。ただし、この場合に POS\_CELL\_LOGICAL または POS\_CELL\_VIEW を指定していると、高速ビュー モードを除いて、カーソルは最後の行に移動します。

## 例

次の例では、カーソルのある行の最初の 3 文字を選択します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	pt.x = 0;
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
	pt.x = 3;
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE を指定すると選択範囲を広げる
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 4.03 以上で利用できます。ただし、POS\_SCROLL\_DONT\_CARE、POS\_SCROLL\_CENTER、POS\_SCROLL\_TOP フラグは Version 6.00 で追加されました。POS\_SCROLL\_ALWAYS は Version 7.00.4 で追加されました。
