# EE\_GET\_SEL\_LENGTH

選択テキストの長さを取得します。このメッセージを直接送るか、または [Editor\_GetSelLength インライン関数](../macro/editor_getsellength) を使うことができます。

```cpp
EE_GET_SEL_LENGTH
wParam = (WPARAM) (size_t) nMaxLen;
lParam = (LPARAM) 0;
```

## パラメーター

`nMaxLen`

最大の長さを指定します。長さがこの値を超える場合は、この値が返されます。このパラメーターに 0 を指定すると、長さは制限されません。複数選択の場合、戻り値がこの値より大きくなることがあります。高速ビュー モードでは、67,108,864 文字を超えて選択されている場合、この値が返されるため、このパラメーターが 0 の場合の戻り値は 0 になります。

## 戻り値

戻り値は選択テキストの長さになります。

## バージョン

EmEditor Professional Version 26.1 以上で利用できます。
