# EE\_GET\_SEL\_TEXTA

選択されているANSIテキストを取得します。このメッセージを直接送るか、または
[Editor\_GetSelTextA インライン関数](../macro/editor_getseltexta) を使うことができます。

```cpp
EE_GET_SEL_TEXTA
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPSTR) szBuffer;
```

## パラメーター

_nBufferSize_

テキストを取得するバッファーのサイズをバイト単位で指定します。文字列終端のヌル文字を含めます。

_szBuffer_

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

_nBufferSize_ に 0 を指定した場合、バッファーに必要なサイズをバイト単位で返します。 _nBufferSize_
が 0 以外の場合は利用されません。
