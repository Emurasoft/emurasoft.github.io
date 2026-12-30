# EE\_GET\_WORD

カーソル位置の単語を返します。このメッセージを直接送るか、または [Editor\_GetWord インライン関数](../macro/editor_getword) を使うことができます。

```cpp
EE_GET_WORD
wParam = (WPARAM) (UINT) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## パラメーター

`nBufferSize`

テキストを取得するバッファーのサイズを文字単位で指定します。文字列終端のヌル文字を含めます。

`szBuffer`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

バッファーに必要なサイズを、終端の NULL 文字を含めて文字単位で返します。`nBufferSize` がこのサイズより小さい場合、バッファーには単語全体が入らず、空になることもあります。Version 26.5.3 以前では、高速ビュー モードでテキストが選択されている場合、単語の代わりに選択テキストが取得されます。

## バージョン

EmEditor Version 10.00 以上で利用できます。
