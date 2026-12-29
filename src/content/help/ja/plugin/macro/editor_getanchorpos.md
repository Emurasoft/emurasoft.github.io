# Editor\_GetAnchorPos

選択範囲の起点を取得します。このインライン関数を使うか、または [EE\_GET\_ANCHOR\_POS メッセージ](../message/ee_get_anchor_pos) を直接送ることができます。

```cpp
void Editor_GetAnchorPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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

選択範囲の起点を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。何も選択されていない場合は、カーソル位置が返されます。

## 戻り値

戻り値は利用されません。

## 例

次の例では、選択を開始した位置にカーソルを移動し、選択を解除します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetAnchorPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 4.03 以上で利用できます。
