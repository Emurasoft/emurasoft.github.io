# Editor\_GetWord

カーソル位置の単語を返します。このインライン関数を使うか、または
[EE\_GET\_WORD メッセージ](../message/ee_get_word) を直接送ることができます。

```cpp
UINT_PTR Editor_GetWord( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nBufferSize`

テキストを取得するバッファーのサイズを文字単位で指定します。文字列終端のヌル文字を含めます。

`szBuffer`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

`nBufferSize` に 0 を指定した場合、バッファーに必要なサイズを文字単位で返します。 `nBufferSize`
が 0 以外の場合は利用されません。

## バージョン

EmEditor Version 10.00 以上で利用できます。
