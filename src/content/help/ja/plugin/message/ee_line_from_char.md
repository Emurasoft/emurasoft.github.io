# EE\_LINE\_FROM\_CHAR

指定したシリアル位置を含む行の、0 を基底とする行番号を返します。シリアル位置は、テキスト全体の先頭からの文字の位置で、0 を基底とします。改行も数えます。CR+LF は 2 文字、CR のみまたは LF のみは 1 文字と数えます。このメッセージを直接送るか、または [Editor\_LineFromChar インライン関数](../macro/editor_linefromchar) を使うことができます。

```cpp
EE_LINE_FROM_CHAR
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (UINT_PTR) nSerialIndex;
```

## パラメーター

`nLogical`

次のうちのいずれかを指定します。

| 定数 | 説明 |
| --- | --- |
| POS\_VIEW | 表示座標 |
| POS\_LOGICAL\_A | 論理座標 (2バイト文字を 2 と数えます) |
| POS\_LOGICAL\_W | 論理座標 (2バイト文字を 1 と数えます) |

`nSerialIndex`

シリアル位置を指定します。このパラメーターに (UINT\_PTR)(-1) を指定すると、EE\_LINE\_FROM\_CHAR は、現在行 (カーソル位置の行) の行番号を返します。

## 戻り値

行番号を返します。Version 26.5.3 以前では、高速ビュー モードの場合、表示座標でもフィルターで隠された行が数えられます。
