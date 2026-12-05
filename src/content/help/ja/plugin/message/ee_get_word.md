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

`nBufferSize` に 0 を指定した場合、バッファーに必要なサイズを文字単位で返します。 `nBufferSize`
が 0 以外の場合は利用されません。

## バージョン

EmEditor Version 10.00 以上で利用できます。
