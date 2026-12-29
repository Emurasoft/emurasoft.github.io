# FIND\_REGEX\_INFO

[Editor\_FindRegex インライン関数](../macro/editor_findregex) ( [EE\_FIND\_REGEX メッセージ](../message/ee_find_regex)) で使用します。この構造体は使用されなくなります。新しいプラグインは、 [FIND\_REGEX\_INFO\_EX 構造体](find_regex_info_ex) を使用してください。

```cpp
typedef struct _FIND_REGEX_INFO {
	size_t cbSize; // sizeof( FIND_REGEX_INFO )
	UINT nFlags;
	LPCWSTR pszRegex;
	LPCWSTR pszText;
	LPCWSTR* ppszStart;
	LPCWSTR* ppszEnd;
	LPCWSTR* ppszNext;
	LPCWSTR pszReplace; // new v9
	LPWSTR pszResult; // new v9
	UINT cchResult; // new v9
} FIND_REGEX_INFO;
```

## フィールド

`cbSize`

sizeof( FIND\_REGEX\_INFO ) を指定します。

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_CASE | 大文字と小文字を区別して検索します。 |
| FLAG\_FIND\_ONLY\_WORD | 単語のみを検索します。 |

メンバーを設定する前に、`= { 0 }` などを使用して構造体をゼロで初期化してください。このフィールドの後にある未使用のバイトは 0 である必要があります。

`pszRegex`

検索する正規表現文字列を指定します。

`pszText`

検索する対象の文字列を指定します。

`ppszStart`

検索に成功すると、ここで指定するポインターにその文字列の開始位置を格納します。

`ppszEnd`

検索に成功すると、ここで指定するポインターにその文字列の終了位置を格納します。

`ppszNext`

検索に成功すると、ここで指定するポインターに次に検索するべき位置を格納します。

`pszReplace`

\[in\] 置換表現を指定します。

`pszResult`

\[out\] 一致した文字列に対して置換表現から作成された文字列を受け取るバッファーへのポインターを指定します。`pszText` の残りの部分は含まれません。一致する文字列がない場合、バッファーは変更されません。`pszReplace` が NULL の場合、または `cchResult` が 0 の場合、このフィールドは使用されません。

`cchResult`

\[in\] バッファーのサイズを文字数で指定します。バッファーには、終端のヌル文字を含めて、文字列全体が入る大きさが必要です。文字列は切り詰められません。

## バージョン

Version 6.00 以上で利用できます。ただし、 `pszReplace`、 `pszResult`、および `cchResult` フィールドは Version 9.00 で追加されました。
