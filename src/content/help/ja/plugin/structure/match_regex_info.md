# MATCH\_REGEX\_INFO

[Editor\_MatchRegex インライン関数](../macro/editor_matchregex) で （ [EE\_MATCH\_REGEX メッセージ](../message/ee_match_regex)） で使用します。この構造体は使用されなくなります。新しいプラグインは、 [MATCH\_REGEX\_INFO\_EX 構造体](match_regex_info_ex) を使用してください。

```cpp
typedef struct _MATCH_REGEX_INFO {
	size_t cbSize; // sizeof( MATCH_REGEX_INFO )
	UINT nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
} MATCH_REGEX_INFO;
```

## フィールド

`cbSize`

sizeof( MATCH\_REGEX\_INFO ) を指定します。

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_CASE | 大文字と小文字を区別して検索します。 |

`pszRegex`

検索する正規表現文字列を指定します。

`pszText`

検索する対象の文字列を指定します。

`pszReplace`

置換式を指定します。

`pszResult`

置換後の文字列を受け取るバッファーへのポインターを指定します。

`cchResult`

バッファーのサイズを文字単位で指定します。

## バージョン

Version 6.00 以上で利用できます。ただし、 `pszReplace`、 `pszResult`、および `cchResult` フィールドは Version 9.00 で追加されました。
