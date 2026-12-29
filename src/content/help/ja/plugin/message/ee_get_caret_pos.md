# EE\_GET\_CARET\_POS

カーソル位置を取得します。このメッセージを直接送るか、または [Editor\_GetCaretPos インライン関数](../macro/editor_getcaretpos) を使うことができます。

```cpp
EE_GET_CARET_POS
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

POS\_VIEW、POS\_LOGICAL\_A、または POS\_LOGICAL\_W には、次のフラグのいずれかを組み合わせることもできます。

| 定数 | 説明 |
| --- | --- |
| POS\_WANT\_X | カーソル位置の x 座標を返します。 |
| POS\_WANT\_Y | カーソル位置の y 座標を返します。 |

`pptPos`

カーソル位置を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。このパラメーターに NULL を指定することはできません。

## 戻り値

`nLogical` に POS\_WANT\_X または POS\_WANT\_Y が含まれる場合、戻り値はカーソル位置の x 座標または y 座標になります (高速ビュー モードでは 0)。それ以外の場合、戻り値は利用されません。
