# MATCH\_REGEX\_INFO\_EX

[Editor\_MatchRegex インライン関数](../macro/editor_matchregex) （ [EE\_MATCH\_REGEX メッセージ](../message/ee_match_regex)） で使用します。

```cpp
typedef struct _MATCH_REGEX_INFO_EX {
	size_t cbSize; // sizeof( MATCH_REGEX_INFO_EX )
	UINT64 nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
} MATCH_REGEX_INFO_EX;
```

## フィールド

`cbSize`

sizeof( MATCH\_REGEX\_INFO\_EX ) を指定します。

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_CASE | 大文字と小文字を区別して検索します。 |
| FLAG\_FIND\_FUZZY | この特別なフラグは、あいまい一致を使用し、正規表現を無効にします。正規表現とあいまい一致を組み合わせることはできません。FLAG\_FIND\_REGEX\_BOOST、FLAG\_FIND\_REGEX\_ONIGMO、FLAG\_FIND\_REGEX\_ONIGMO\_PERL、FLAG\_FIND\_SEPARATE\_CRLF と組み合わせることはできません。Version 22.0 以上で利用できます。 |
| FLAG\_FIND\_REGEX\_BOOST | 正規表現エンジンとして Boost.Regex を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 正規表現エンジンとして Onigmo を使用し、Ruby 構文を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 正規表現エンジンとして Onigmo を使用し、Perl 構文を使用します。Version 24.4 以上で利用できます。 |
| FLAG\_FIND\_SEPARATE\_CRLF | CR と LF を区別します。 |

`pszRegex`

文字列全体が一致する必要がある正規表現を指定します。

`pszText`

正規表現と比較する文字列を指定します。

`pszReplace`

\[in\] 置換表現を指定します。

`pszResult`

\[out\] 一致した文字列に対して置換表現から作成された文字列を受け取るバッファーへのポインターを指定します。`pszText` の残りの部分は含まれません。一致する文字列がない場合、バッファーは変更されません。`pszReplace` が NULL の場合、または `cchResult` が 0 の場合、このフィールドは使用されません。

`cchResult`

\[in\] バッファーのサイズを文字数で指定します。バッファーには、終端のヌル文字を含めて、文字列全体が入る大きさが必要です。文字列は切り詰められません。

## バージョン

Version 15.7 以上で利用できます。
