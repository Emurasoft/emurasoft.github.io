# EE\_LINE\_INDEX

指定した行の最初の文字のシリアル位置を返します。シリアル位置は、テキスト全体の先頭からの文字の位置で、0 を基底とします。このメッセージを直接送るか、または [Editor\_LineIndex インライン関数](../macro/editor_lineindex) を使うことができます。

```cpp
EE_LINE_INDEX
wParam = (WPARAM) (BOOL) bLogical;
lParam = (LPARAM) (UINT_PTR) yLine;
```

## パラメーター

`bLogical`

論理座標を指定する場合は TRUE を、表示座標を指定する場合は FALSE を指定します。

`yLine`

0 を基底とする行番号を指定します。このパラメーターに (UINT)(-1) を指定すると、現在行 (カーソル位置の行) の番号を指定することになります。-1 を指定した場合、`bLogical` に関係なく、カーソルを含む論理行が使用されます。

## 戻り値

シリアル位置を返します。Version 26.5.3 以前では、高速ビュー モードの場合、表示座標でもフィルターで隠された行が数えられます。
