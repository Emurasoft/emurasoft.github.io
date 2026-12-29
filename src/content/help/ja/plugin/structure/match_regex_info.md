# MATCH\_REGEX\_INFO

[Editor\_MatchRegex インライン関数](../macro/editor_matchregex) （ [EE\_MATCH\_REGEX メッセージ](../message/ee_match_regex)） で使用します。この構造体は使用されなくなります。新しいプラグインは、 [MATCH\_REGEX\_INFO\_EX 構造体](match_regex_info_ex) を使用してください。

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

メンバーを設定する前に、`= { 0 }` などを使用して構造体をゼロで初期化してください。このフィールドの後にある未使用のバイトは 0 である必要があります。

`pszRegex`

文字列全体が一致する必要がある正規表現を指定します。

`pszText`

正規表現と比較する文字列を指定します。

`pszReplace`

置換式を指定します。

`pszResult`

一致した文字列に対して置換表現から作成された文字列を受け取るバッファーへのポインターを指定します。`pszText` の残りの部分は含まれません。一致する文字列がない場合、バッファーは変更されません。`pszReplace` が NULL の場合、または `cchResult` が 0 の場合、このフィールドは使用されません。

`cchResult`

バッファーのサイズを文字単位で指定します。バッファーには、終端のヌル文字を含めて、文字列全体が入る大きさが必要です。文字列は切り詰められません。

## バージョン

Version 6.00 以上で利用できます。ただし、 `pszReplace`、 `pszResult`、および `cchResult` フィールドは Version 9.00 で追加されました。
