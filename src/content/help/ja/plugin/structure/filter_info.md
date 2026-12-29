# FILTER\_INFO

[EE\_FILTER](../message/ee_filter) メッセージで使用します。この構造体は廃止になりました。新しいプラグインはこの代わりに [FILTER\_INFO\_EX 構造体](filter_info_ex) を使用してください。

```cpp
typedef struct _FILTER_INFO {
	UINT cbSize;
	UINT flags;
	int iColumn;
	LPCWSTR pszFilter;
	INT_PTR xBegin;
	INT_PTR xEnd;
} FILTER_INFO;
```

## フィールド

`cbSize`

この構造体のサイズ、sizeof( FILTER\_INFO ) を指定します。

`flags`

次の値を組み合わせて指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FIND\_CASE | 大文字と小文字を区別して検索します。 |
| FLAG\_FIND\_CONTINUE | 次に EE\_FILTER メッセージを呼ぶ際にフィルターをクリアしないことを示します。この EE\_FILTER メッセージの直後には、フィルターが適用されず、次のメッセージまでフィルターの適用を待ちます。このフラグは複数レベルのフィルターを作成する時に使用します。FLAG\_FIND\_KEEP\_PREVIOUS フラグと似ていますが、EE\_FILTER メッセージを呼び出す毎にフィルターが適用されないため、複数のレベルが存在する場合には、FLAG\_FIND\_KEEP\_PREVIOUS より高速に動作します。 |
| FLAG\_FIND\_ESCAPE | 文字列をエスケープ シーケンスで指定します。 |
| FLAG\_FIND\_KEEP\_PREVIOUS | この EE\_FILTER メッセージによって既存のフィルターをクリアしないことを示します。このフラグは複数レベルのフィルターを作成する時に使用します。 |
| FLAG\_FIND\_LOGICAL\_OR | 複数レベルのフィルターの場合、以前のレベルに論理和 (論理 OR) でフィルターを実行します。Version 15.0 以上で利用できます。 |
| FLAG\_FIND\_NEGATIVE | 指定する文字列に一致する行を除外します。 |
| FLAG\_FIND\_ONLY\_WORD | 単語のみを検索します。 |
| FLAG\_FIND\_REG\_EXP | 文字列を正規表現で指定します。 |
| FLAG\_FIND\_REMOVE\_LAST | 最後に追加されたフィルターのレベルを削除します。Version 14.8 以上で利用できます。 |

`iColumn`

検索したい列を、0 を基底とするインデックスで指定します。-1 を指定すると行全体から検索します。-2 を指定すると `xBegin` と `xEnd`
フィールドによってテキストの開始位置と終了位置を指定します。

`pszFilter`

検索する文字列を指定します。

`xBegin`

各行で検索したいテキストの最初の文字の 0 を基底とするインデックスを、論理文字単位で指定します。行の最後から `xEnd` で指定する文字数だけを検索する場合には -1 を指定します。このフィールドを有効にするには `iColumn` フィールドに -2 を指定する必要があります。

`xEnd`

各行で検索したいテキストの直後の文字の 0 を基底とするインデックスを、論理文字単位で指定します。行の最後まで全部を検索する場合には -1 を指定します。このフィールドを有効にするには `iColumn` フィールドに -2 を指定する必要があります。

## バージョン

EmEditor Professional Version 14.7 以上で利用できます。
