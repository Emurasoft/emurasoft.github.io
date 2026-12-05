# STRING\_BUF

[EE\_INFO メッセージ](../message/ee_info) で使用します。

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## フィールド

`pBuf`

文字列を取得するバッファーを指定します。

`cchBuf`

バッファーのサイズを文字数で指定します。

## バージョン

Version 20.6 以上で利用できます。
