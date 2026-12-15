# Editor\_GetUnicodeName

指定された文字または文字列のUnicode名を取得します。このインライン関数を使うか、または
[EE\_GET\_UNICODE\_NAME](../message/ee_get_unicode_name) メッセージを直接送ることができます。

```cpp
int Editor_GetUnicodeName( HWND hwnd, LPWSTR pBuf, int cchBuf, LPCWSTR pstrSrc, int cchSrc );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pBuf`

Unicode名を取得するバッファーを指定します。

`cchBuf`

終端 NULL 文字を含めた文字のバッファーのサイズを指定します。

`pstrSrc`

ソース文字または文字列を指定します。

`cchSrc`

`pstrSrc` で指定された文字数を指定します。-1 を指定した場合、`pstrSrc` は NULL で終わる必要があり、その長さが使用されます。

## 戻り値

`cchBuf` に 0 を指定した場合、バッファーに必要なサイズを終端 NULL 文字を含めて文字単位で返します。`cchBuf` が 0 以外の場合、バッファーにコピーされた文字数を終端 NULL 文字を含めずに返します。`pstrSrc` が NULL の場合、0 を返します。

## バージョン

Version 19.1 以上で利用できます。
