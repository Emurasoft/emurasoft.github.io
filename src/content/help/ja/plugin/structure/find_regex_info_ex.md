# FIND\_REGEX\_INFO\_EX

[Editor\_FindRegex インライン関数](../macro/editor_findregex) ( [EE\_FIND\_REGEX メッセージ](../message/ee_find_regex)) で使用します。

```cpp
typedef struct _FIND_REGEX_INFO_EX {
	size_t cbSize; // sizeof( FIND_REGEX_INFO_EX )
	UINT64 nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR* ppszStart;
	LPCWSTR* ppszEnd;
	LPCWSTR* ppszNext;
	LPCWSTR pszReplace;
	LPWSTR pszResult;
	UINT cchResult;
	LPCWSTR pszStartAt;
	UINT nBackRefResult;
	UINT nBackRefBuf;
	BACK_REF BackRef[MAX_BACK_REF];
} FIND_REGEX_INFO_EX;
```

## フィールド

`cbSize`

sizeof( FIND\_REGEX\_INFO\_EX ) を指定します。

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_CASE | 大文字と小文字を区別して検索します。 |
| FLAG\_FIND\_FUZZY | この特別なフラグは、あいまい一致を使用し、正規表現を無効にします。正規表現とあいまい一致を組み合わせることはできません。FLAG\_FIND\_REGEX\_BOOST、FLAG\_FIND\_REGEX\_ONIGMO、FLAG\_FIND\_REGEX\_ONIGMO\_PERL、FLAG\_FIND\_SEPARATE\_CRLF と組み合わせることはできません。Version 22.0 以上で利用できます。 |
| FLAG\_FIND\_ONLY\_WORD | 単語のみを検索します。 |
| FLAG\_FIND\_REGEX\_BOOST | 正規表現エンジンとして Boost.Regex を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 正規表現エンジンとして Onigmo を使用し、Ruby 構文を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 正規表現エンジンとして Onigmo を使用し、Perl 構文を使用します。Version 24.4 以上で利用できます。 |
| FLAG\_FIND\_SEPARATE\_CRLF | CR と LF を区別します。 |

`pszRegex`

検索する正規表現文字列を指定します。

`pszText`

検索する対象の文字列を指定します。

`ppszStart`

検索に成功すると、ここで指定するポインターにその文字列の開始位置を格納します。FLAG\_FIND\_FUZZY が指定されている場合、このポインターは設定されません。代わりに BackRef\[0\] を使用してください。

`ppszEnd`

検索に成功すると、ここで指定するポインターにその文字列の終了位置を格納します。FLAG\_FIND\_FUZZY が指定されている場合、このポインターは設定されません。代わりに BackRef\[0\] を使用してください。

`ppszNext`

検索に成功すると、ここで指定するポインターに次に検索するべき位置を格納します。

`pszReplace`

\[in\] 置換表現を指定します。

`pszResult`

\[out\] 一致した文字列に対して置換表現から作成された文字列を受け取るバッファーへのポインターを指定します。`pszText` の残りの部分は含まれません。一致する文字列がない場合、バッファーは変更されません。`pszReplace` が NULL の場合、または `cchResult` が 0 の場合、このフィールドは使用されません。

`cchResult`

\[in\] バッファーのサイズを文字数で指定します。バッファーには、終端のヌル文字を含めて、文字列全体が入る大きさが必要です。文字列は切り詰められません。

`pszStartAt`

\[in\] 検索を開始する位置を指定します。これが NULL の場合、検索は文字列 (pszText) の最初から開始します。

`nBackRefResult`

\[out\] `BackRef` フィールドに格納された要素の数を返します。この数には、一致した文字列全体を表す BackRef\[0\] も含まれます。一致に使用されなかったグループがある場合、そのグループとそれより後のグループは返されません。このフィールドは、文字列が見つかった場合のみ設定されます。

`nBackRefBuf`

\[in\] `BackRef` フィールドに受け取る要素の最大数を MAX\_BACK\_REF 以下の値で指定します。後方参照を受け取る必要がない場合には 0 を指定します。

`BackRef`

\[out\] 後方参照を返します。例: BackRef\[0\] = \\0, BackRef\[1\] = \\1, BackRef\[2\] = \\2, ..., BackRef\[1000\] = \\k<1000>。各要素は BACK\_REF 構造体です。

```cpp
typedef struct _BACK_REF {
	UINT cchBegin;
	UINT cchEnd;
} BACK_REF;
```

`cchBegin` は後方参照の開始位置、 `cchEnd` は終了位置で、どちらも `pszText` の先頭からのオフセットを文字数で表します。

## バージョン

Version 15.7 以上で利用できます。ただし、`pszStartAt`、`nBackRefResult`、`nBackRefBuf`、`BackRef` フィールドは Version 15.9 で追加されました。
