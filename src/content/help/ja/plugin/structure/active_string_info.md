# ACTIVE\_STRING\_INFO

[EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) メッセージで使用します。

```cpp
typedef struct _ACTIVE_STRING_INFO {
	UINT cbSize;
	LPWSTR pBuf;
	UINT cchBuf;
	UINT nFlags;
} ACTIVE_STRING_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ、sizeof( ACTIVE\_STRING\_INFO ) を指定します。

`pBuf`

アクティブな文字列を取得するバッファーを指定します。

`cchBuf`

バッファーのサイズを文字単位で指定します。バッファーが小さすぎる場合は、空の文字列になります。

`nFlags`

現在、使用されていません。

## バージョン

Version 16.9 以上で利用できます。
