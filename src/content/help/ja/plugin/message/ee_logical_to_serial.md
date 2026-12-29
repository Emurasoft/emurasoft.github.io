# EE\_LOGICAL\_TO\_SERIAL

論理座標をシリアル位置に変換します。シリアル位置は、テキスト全体の先頭からの文字の位置で、0 を基底とします。改行も数えます。CR+LF は 2 文字、CR のみまたは LF のみは 1 文字と数えます。このメッセージを直接送るか、または [Editor\_LogicalToSerial インライン関数](../macro/editor_logicaltoserial) を使うことができます。

```cpp
EE_LOGICAL_TO_SERIAL
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptLogical
```

## パラメーター

`pptLogical`

論理座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。文書に存在する位置を指定する必要があります。行末または文書の末尾を越える位置を指定すると、正しくない値が返されます。

## 戻り値

シリアル位置を返します。
