# EE\_SET\_ANCHOR\_POS

選択範囲の起点を設定します。このメッセージを直接送るか、または [Editor\_SetAnchorPos インライン関数](../macro/editor_setanchorpos) を使うことができます。

```cpp
EE_SET_ANCHOR_POS
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## パラメーター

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

## バージョン

Version 4.03 以上で利用できます。
