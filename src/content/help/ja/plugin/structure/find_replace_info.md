# FIND\_REPLACE\_INFO

[EE\_FIND\_REPLACE メッセージ](../message/ee_find_replace) で使用します。

```cpp
typedef struct _FIND_REPLACE_INFO {
	UINT cbSize;
	UINT64 nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	UINT64 nCount;
	UINT64 nMatchedLines;
} FIND_REPLACE_INFO;
```

## フィールド

`cbSize`

sizeof( FIND\_REPLACE\_INFO ) を指定します。

`nFlags`

次の値の組み合わせになります。

| 定数 | 説明 |
| --- | --- |
| FLAG\_FIND\_AROUND | 文末(文頭)まで検索したら、文頭(文末)に移動する。 |
| FLAG\_FIND\_BOL | 正規表現「^」が選択の最初に一致することができます。Version 17.4 以上で利用できます。 |
| FLAG\_FIND\_BOOKMARK | 見つかった行にブックマークを設定します。 |
| FLAG\_FIND\_CASE | 大文字と小文字を区別します。 |
| FLAG\_FIND\_COUNT | 文字列の一致する数を数えます。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 抽出の結果より頻出文字列の表を作成します。FLAG\_FIND\_EXTRACT、および FLAG\_FIND\_LINE\_ONLY または FLAG\_FIND\_MATCHED\_ONLY のいずれかと組み合わせて使用します。ウィンドウのタブが有効である必要があります。Version 19.5 以上で利用できます。 |
| FLAG\_FIND\_EMBEDDED\_NL | CSV文書に埋め込まれた改行コードを検索し、その他の改行コードは検索しません。 |
| FLAG\_FIND\_EOL | 正規表現「$」が選択の最後に一致することができます。Version 17.4 以上で利用できます。 |
| FLAG\_FIND\_ESCAPE | エスケープ シーケンスを使用します。 |
| FLAG\_FIND\_EXTRACT | 見つかった行を抽出して新規文書を作成します。 |
| FLAG\_FIND\_FILENAMES\_ONLY | ファイル名だけを抽出します。FLAG\_FIND\_EXTRACT と組み合わせて使用します。FLAG\_FIND\_LINE\_ONLY または FLAG\_FIND\_MATCHED\_ONLY と組み合わせて指定できません。 |
| FLAG\_FIND\_LINE\_ONLY | 検索した文字列を含む行全体だけを抽出します。FLAG\_FIND\_OUTPUT\_DISPLAY と同じ値です。FLAG\_FIND\_EXTRACT と組み合わせて使用します。 |
| FLAG\_FIND\_MATCHED\_ONLY | 一致した文字列だけを抽出します。FLAG\_FIND\_EXTRACT と組み合わせて使用します。 |
| FLAG\_FIND\_FUZZY | あいまい一致を使用します。Version 22.0 以上で利用できます。 |
| FLAG\_FIND\_INSERT\_COLUMN | 一致した文字列を CSV 文書の新しい列に抽出します。1 つ以上の列が選択されている必要があります。FLAG\_FIND\_EXTRACT と組み合わせて指定する必要があります。 |
| FLAG\_FIND\_LINK\_FILE | `pszFind` が改行で分割された複数の検索文字列を含むリンク ファイルへのファイルのパスであることを指定します。単一の文字列の置換には使用できません。Version 21.6 以上で利用できます。 |
| FLAG\_FIND\_LOOKAROUND | 選択範囲のみの正規表現を使用する検索で周辺を見ます。Version 17.4 以上で利用できます。 |
| FLAG\_FIND\_NEXT | カーソル位置より下方向に検索します。これが指定されていない場合、上方向に検索します。 |
| FLAG\_FIND\_NO\_OVERLAP | 次を検索または前を検索で、重ならない文字列のみ一致します。 |
| FLAG\_FIND\_NO\_PROMPT | 検索する文字列が見つからなくてもプロンプト ダイアログ ボックスを表示しません。 |
| FLAG\_FIND\_NUMBER\_RANGE | [数値範囲表現](../../howto/search/number_range_syntax) に一致します。このフラグは、FLAG\_FIND\_ESCAPE または FLAG\_FIND\_REG\_EXP と一緒に指定することはできません。 |
| FLAG\_FIND\_ONLY\_WORD | 単語のみを検索します。 |
| FLAG\_FIND\_OPEN\_DOC | 同じフレーム ウィンドウ内に開いているすべての文書から検索します。 |
| FLAG\_FIND\_OUTPUT | 抽出結果をアウトプット バーに表示します。FLAG\_FIND\_EXTRACT と組み合わせて使用します。 |
| FLAG\_FIND\_REG\_EXP | 正規表現を使って検索します。 |
| FLAG\_FIND\_REGEX\_BOOST | 正規表現エンジンとして Boost.Regex を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 正規表現エンジンとして Onigmo を使用し、Ruby 構文を使用します。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 正規表現エンジンとして Onigmo を使用し、Perl 構文を使用します。Version 24.4 以上で利用できます。 |
| FLAG\_FIND\_SAVE\_HISTORY | 次の検索用に、検索文字列を保存します。 |
| FLAG\_FIND\_SELECT\_ALL | 一致する文字列をすべて選択します。 |
| FLAG\_FIND\_SEPARATE\_CRLF | CR と LF を別々に扱います。 |
| FLAG\_FIND\_SEL\_ONLY | 選択範囲のみ検索します。 |
| FLAG\_REPLACE\_ALL | すべて置換します。 |
| FLAG\_REPLACE\_SEL\_ONLY | すべて置換の場合に選択範囲のテキストのみを対象とします。FLAG\_REPLACE\_ALL とともに指定する必要があります。 |

`pszFind`

\[in\] 検索する文字列を指定します

`pszReplace`

\[in\] 置換後の文字列を指定します。置換でない場合には、NULL を指定する必要があります。FLAG\_FIND\_EXTRACT が指定されている場合、文書は変更されず、置換した結果の文字列が抽出されます。この場合、この値には NULL または空でない文字列を指定する必要があります。NULL でない場合は、FLAG\_FIND\_REG\_EXP または FLAG\_FIND\_NUMBER\_RANGE も指定する必要があります。

`nCount`

\[out\] nFlags が FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT、または FLAG\_REPLACE\_ALL を含んでいる場合、一致した数を返します。この構造体が連続検索/置換または一括検索/置換の項目の場合、このフィールドは設定されません。[BATCH\_INFO](batch_info) または [BATCH\_GREP\_INFO](batch_grep_info) 構造体の `nTotalCount` を参照してください。

`nMatchedLines`

\[out\] nFlags が FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT、または FLAG\_REPLACE\_ALL を含んでいる場合、一致した行数を返します。この構造体が連続検索/置換または一括検索/置換の項目の場合、このフィールドは設定されません。[BATCH\_INFO](batch_info) または [BATCH\_GREP\_INFO](batch_grep_info) 構造体の `nTotalCount` を参照してください。

## バージョン

Version 15.7 以上で利用できます。
