# EE\_GET\_ANCHOR\_POS

選択範囲の起点を取得します。このメッセージを直接送るか、または [Editor\_GetAnchorPos インライン関数](../macro/editor_getanchorpos) を使うことができます。

```cpp
EE_GET_ANCHOR_POS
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

選択範囲の起点を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。何も選択されていない場合は、カーソル位置が返されます。

## 戻り値

戻り値は利用されません。

## バージョン

Version 4.03 以上で利用できます。
