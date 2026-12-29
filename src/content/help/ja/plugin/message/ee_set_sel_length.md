# EE\_SET\_SEL\_LENGTH

選択テキストの長さを設定します。このメッセージを直接送るか、または [Editor\_SetSelLength インライン関数](../macro/editor_setsellength) を使うことができます。

```cpp
EE_SET_SEL_LENGTH
wParam = (WPARAM) (UINT_PTR) nLen;
lParam = 0;
```

## パラメーター

`nLen`

選択テキストの長さを文字単位で指定します。CR+LF は 2 文字と数えます。新しい選択範囲は、現在の選択範囲の開始位置から始まります。何も選択されていない場合は、カーソル位置から始まります。このパラメーターが 0 の場合は、選択を解除し、カーソルを選択範囲の開始位置に移動します。

## 戻り値

戻り値は利用されません。
