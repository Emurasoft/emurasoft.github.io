# Editor\_SetAnchorPos

選択範囲の起点を設定します。このインライン関数を使うか、または [EE\_SET\_ANCHOR\_POS メッセージ](../message/ee_set_anchor_pos) を直接送ることができます。

```cpp
HRESULT Editor_SetAnchorPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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

選択範囲の起点を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

成功すると `S_OK` を返します。`pptPos` が NULL の場合、または POS\_CELL\_LOGICAL か POS\_CELL\_VIEW が指定されていて文書が CSV モードでない場合は `E_INVALIDARG` を返します。

## 例

次の例では、選択範囲を文書の先頭まで広げます。カーソルは移動しません。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetAnchorPos( hwndView, POS_LOGICAL_W, &pt );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 4.03 以上で利用できます。
