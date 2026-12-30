# EE\_SERIAL\_TO\_LOGICAL

シリアル位置を論理座標に変換します。シリアル位置は、テキスト全体の先頭からの文字の位置で、0 を基底とします。改行も数えます。CR+LF は 2 文字、CR のみまたは LF のみは 1 文字と数えます。このメッセージを直接送るか、または [Editor\_SerialToLogical インライン関数](../macro/editor_serialtological) を使うことができます。

```cpp
EE_SERIAL_TO_LOGICAL
wParam = (WPARAM) (UINT_PTR) nSerial;
lParam = (LPARAM) (POINT_PTR*) pptLogical;
```

## パラメーター

`nSerial`

シリアル位置を指定します。テキストの終わりより後の位置を指定した場合、テキストの終わりの座標が返されます。

`pptLogical`

論理座標を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
