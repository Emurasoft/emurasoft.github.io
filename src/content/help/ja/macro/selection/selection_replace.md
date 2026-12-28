# Replace メソッド (Selection オブジェクト)

指定した文字列を指定した文字列に置き換えます。

### \[JavaScript\]

```javascript
nFound = document.selection.Replace( strFind, strReplace, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.Replace( strFind, strReplace, nFlags[, nExFlags] )
```

## 引数

`strFind`

検索する文字列を指定します。eeExFindNumberRange を指定すると、この文字列は区間表記の数値範囲になります。

`strReplace`

置き換える文字列を指定します。

`nFlags`

次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| eeFindAround | 文末まで検索したら文頭に移動し、文頭まで検索したら文末に移動します。 |
| eeFindExtract | 一致した文字列を `strReplace` で置換した結果を抽出します。`nExFlags` に eeExFindInsertColumn を指定しない場合、結果は新規文書に抽出されます。この場合、 `strFind` には正規表現または数値範囲を使用する必要があり、 `strReplace` は空にできません。<br>`nExFlags` に eeExFindInsertColumn を指定した場合、結果は新しい列に挿入されます。この場合、CSV 文書がアクティブで、1 列以上の列が選択されている必要があります。 `strFind` に正規表現も数値範囲も使用しない場合、 `strReplace` は空である必要があり、新しい列には一致した文字列が挿入されます。 |
| eeFindMatchDotNL | 正規表現「.」が改行コードに一致することができます。 |
| eeFindOutput | 抽出結果の一覧をアウトプット バーに表示します。eeFindExtract と一緒に指定する必要があります。 |
| eeFindReplaceCase | 大文字と小文字を区別して検索します。 |
| eeFindReplaceEmbeddedNL | CSV文書に埋め込まれた改行コードを検索し、その他の改行コードは検索しません。 |
| eeFindReplaceEscSeq | 文字列をエスケープ シーケンスで指定します。eeFindReplaceRegExp または eeExFindNumberRange と組み合わせて指定できません。 |
| eeFindReplaceOnlyWord | 単語のみを検索します。 |
| eeFindReplaceOpenDoc | 同じフレーム ウィンドウ内に開いているすべての文書から検索します。 |
| eeFindReplaceQuiet | 指定した文字列が見つからなかった場合、ステータス バーにメッセージを表示しません。 |
| eeFindReplaceRegExp | 文字列を正規表現で指定します。eeFindReplaceEscSeq または eeExFindNumberRange と組み合わせて指定できません。 |
| eeFindReplaceSelOnly | 選択範囲のみ置換します。 |
| eeFindSaveHistory | 次の検索用に、検索文字列を保存します。 |
| eeReplaceAll | すべて一度に置換します。 |
| eeReplaceSelOnly | 選択範囲のみ置換します。(eeFindReplaceSelOnly と同じ) |

`nExFlags`

次の値の組み合わせを指定します。ただし、eeExFindRegexBoost、eeExFindRegexOnigmo、eeExFindRegexOnigmoPerl は、どれか1個のみ指定できます。どれも指定されない場合には、既定の正規表現エンジンを使用します。

|     |     |
| --- | --- |
| eeExFindBOL | 正規表現「^」が選択の最初に一致することができます。 |
| eeExFindEOL | 正規表現「$」が選択の最後に一致することができます。 |
| eeExFindFuzzy | あいまい一致を使用します。 |
| eeExFindInsertColumn | 置換表現によって新しい CSV 列を作成し、元の列は変更されません。nFlags パラメーターに eeFindReplaceRegExp が指定されていない場合、置換表現は空である必要があり、新しい列は一致した文字列を変更なしに埋められます。新しい列は元の列の右側に挿入されます。eeFindExtract と共に指定する必要があります。 |
| eeExFindLookaround | 選択範囲のみの正規表現を使用する検索で周辺を見ます。 |
| eeExFindNoOverlap | 次または前の一致を検索する際、重なる文字列には一致しません。 |
| eeExFindNumberRange | [数値範囲表現](../../howto/search/number_range_syntax) に一致します。このフラグは、eeFindReplaceEscSeq または eeFindReplaceRegExp と一緒に指定することはできません。 |
| eeExFindRegexBoost | 正規表現エンジンとして Boost.Regex を使用します。 |
| eeExFindRegexOnigmo | 正規表現エンジンとして Onigmo を使用し、Ruby 構文を使用します。 |
| eeExFindRegexOnigmoPerl | 正規表現エンジンとして Onigmo を使用し、Perl 構文を使用します。 |
| eeExFindSeparateCRLF | CR と LF を区別します。 |

## 戻り値

eeReplaceAll または eeFindExtract を指定すると、置換した文字列の数を返します。それ以外の場合、文字列が見つかった場合は 1 を返し、見つからない場合は 0 を返します。

## 例

### \[JavaScript\]

次の例では、すべての「apple」を「orange」に置換し、置換した文字列の数を表示します。

```javascript
n = document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
alert( n );
```

次の例では、正規表現を使用して、各行の単語と数値を入れ替えます。

```javascript
document.selection.Replace( "^(\\w+) (\\d+)$", "\\2 \\1", eeReplaceAll | eeFindReplaceRegExp );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
