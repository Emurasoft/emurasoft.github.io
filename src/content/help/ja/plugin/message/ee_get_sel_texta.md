# EE\_GET\_SEL\_TEXTA

選択されているANSIテキストを取得します。このメッセージを直接送るか、または
[Editor\_GetSelTextA インライン関数](../macro/editor_getseltexta) を使うことができます。

```cpp
EE_GET_SEL_TEXTA
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPSTR) szBuffer;
```

## パラメーター

`nBufferSize`

テキストを取得するバッファーのサイズをバイト単位で指定します。文字列終端のヌル文字を含めます。

`szBuffer`

テキストを取得するバッファーへのポインターを指定します。テキストは、文書のエンコードに対応する ANSI コード ページで変換されます。エンコードが Unicode (UTF-8 を含む) の場合は、システムの ANSI コード ページが使用されます。コード ページに含まれない文字は失われます。すべての文字を取得するには、Unicode 版を使用してください。

## 戻り値

`nBufferSize` に 0 を指定した場合、バッファーに必要なサイズをバイト単位で返します。 `nBufferSize`
が 0 以外の場合は利用されません。

何も選択されていない場合、必要なサイズは 0 です。バッファーには、テキスト全体が入る大きさが必要です。足りない場合、空の文字列になることがあります。
