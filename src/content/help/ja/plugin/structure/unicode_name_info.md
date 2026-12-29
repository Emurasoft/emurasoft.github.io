# UNICODE\_NAME\_INFO

[EE\_GET\_UNICODE\_NAME メッセージ](../message/ee_get_unicode_name) で使用します。

```cpp
typedef struct _UNICODE_NAME_INFO {
	UINT cbSize;
	int cchBuf;
	LPWSTR pBuf;
	LPCWSTR pstrSrc;
	int cchSrc;
} UNICODE_NAME_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ、sizeof( UNICODE\_NAME\_INFO )を指定します。

`cchBuf`

バッファーのサイズを、終端 NULL 文字を含めて文字単位で指定します。

`pBuf`

Unicode名を取得するバッファーを指定します。

`pstrSrc`

ソース文字または文字列を指定します。

`cchSrc`

`pstrSrc` で指定された文字数を指定します。-1 を指定する場合、`pstrSrc` はヌル文字で終了する必要があり、その長さが使用されます。

## バージョン

Version 19.1 以上で利用できます。
