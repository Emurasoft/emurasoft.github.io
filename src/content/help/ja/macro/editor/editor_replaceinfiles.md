# ReplaceInFiles メソッド (Editor オブジェクト)

指定するパスの複数のファイルから文字列を置換します。ユーザーが途中で処理を中止した場合、エラーを発生します。

### \[JavaScript\]

```javascript
nFound = editor.ReplaceInFiles( strFind, strReplace, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] );
```

### \[VBScript\]

```vbscript
nFound = editor.ReplaceInFiles( strFind, strReplace, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] )
```

## パラメーター

`strFind`

検索する文字列を指定します。

`strReplace`

置換後の文字列を指定します。

`strPath`

検索するパスを指定します。ここには、\\* または ? のワイルド カードを含めて指定することができます。複数のファイルを指定する場合は、; で区切ります。

`nFlags`

次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| eeFindRecursive | サブフォルダーも検索します。 |
| eeFindReplaceCase | 大文字と小文字を区別して検索します。 |
| eeFindReplaceEscSeq | 文字列をエスケープ シーケンスで指定します。eeFindReplaceRegExp と組み合わせて指定できません。 |
| eeFindReplaceIgnoreFiles | `strFilesToIgnore` で指定する名前のファイルまたはフォルダーを無視します。 |
| eeFindReplaceOnlyWord | 単語のみを検索します。 |
| eeFindReplaceRegExp | 文字列を正規表現で指定します。eeFindReplaceEscSeq と組み合わせて指定できません。 |
| eeFindSaveHistory | 次の検索用に、検索文字列を保存します (EmEditor Professional 26.5 以上のみ)。 |
| eeOpenDetectAll | すべて自動検出します。 |
| eeOpenDetectCharset | HTML/XML の Charset を検出します。 |
| eeOpenDetectUnicode | Unicode サイン (BOM) を検出します。 |
| eeOpenDetectUTF8 | UTF-8 を自動検出します。 |
| eeReplaceBackup | バックアップを保存します。eeReplaceKeepOpen と組み合わせて指定できません。 |
| eeReplaceKeepOpen | 変更したファイルを開いたままにします。eeReplaceBackup と組み合わせて指定できません。 |

`nEncoding`

開くファイルのエンコードを指定します。 [エンコード定数](../const/const_encoding) から選択するか、または
Windows で使用されるエンコードを指定します。0 を指定するか省略すると、検索されたファイル名に関連付けられている構成のプロパティに指定されているエンコードが使用されます。

`strFilesToIgnore`

`nFlags` に eeFindReplaceIgnoreFiles
を指定した場合、無視するファイルまたはフォルダーの名前を指定します。ここには、\\* または ? のワイルド
カードを含めて指定することができます。複数のファイルを指定する場合は、; で区切ります。

`strBackupPath`

`nFlags` に eeReplaceBackup を指定した場合、バックアップ先フォルダーを指定します。省略するか空の文字列を指定すると、バックアップは保存されません。

`nExFlags`

次の値の組み合わせを指定します。ただし、eeExFindRegexBoost、eeExFindRegexOnigmo、eeExFindRegexOnigmoPerl は、どれか1個のみ指定できます。どれも指定されない場合には、既定の正規表現エンジンを使用します。

|     |     |
| --- | --- |
| eeExFindFuzzy | あいまい一致を使用します。 |
| eeExFindNumberRange | [数値範囲表現](../../howto/search/number_range_syntax) に一致します。このフラグは、eeFindReplaceEscSeq または eeFindReplaceRegExp と一緒に指定することはできません。 |
| eeExFindRegexBoost | 正規表現エンジンとして Boost.Regex を使用します。 |
| eeExFindRegexOnigmo | 正規表現エンジンとして Onigmo を使用し、Ruby 構文を使用します。 |
| eeExFindRegexOnigmoPerl | 正規表現エンジンとして Onigmo を使用し、Perl 構文を使用します。 |
| eeExFindSeparateCRLF | CR と LF を区別します。 |

`nLimit`

一致の数がこの数字に到達すると、EmEditor はファイルの検索を終了します。0 を指定するか省略すると、EmEditor はファイルの検索を終了しません。

## 戻り値

戻り値は検索したすべてのファイル内で置換された文字列の合計数になります。

## 注意

`nFlags` に eeReplaceKeepOpen を指定しない場合、この操作は元に戻すことはできません。その場合、 `nFlags`
に eeReplaceBackup
を指定して、バックアップを保存することをおすすめします。バックアップ先フォルダーに同じファイル名が存在する場合、以前のファイル上に上書き保存されます。

## 例

### \[JavaScript\]

次の例では、フォルダー内のテキスト ファイルで、「apple」を「orange」に置換します。元のファイルは、バックアップ フォルダーに保存されます。

```javascript
n = editor.ReplaceInFiles( "apple", "orange", "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

## バージョン

EmEditor Professional Version 4.02 以上で利用できます。
