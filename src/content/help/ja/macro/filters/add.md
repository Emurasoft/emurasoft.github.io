# Add メソッド (Filters コレクション)

フィルターを一覧の最後に追加します。

### \[JavaScript\]

```javascript
list.Add( strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ] );
```

### \[VBScript\]

```vbscript
list.Add strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ]
```

## パラメーター

`strFilter`

検索する文字列を指定します。

`bEnabled`

フィルターが有効かどうかを指定します。

`iColumn`

取得するテキストの列の 1 から始まるインデックスを指定します。0 を指定すると行全体から検索します。-1 を指定すると xBegin と xEnd パラメーターによってテキストの開始位置と終了位置を指定します。

`nFlags`

次の値を組み合わせて指定します。

|     |     |
| --- | --- |
| eeFindLogicalOr | 複数レベルのフィルターの場合、以前のレベルに論理和 (論理 OR) でフィルターを実行します。 |
| eeFindNegative | フィルター ツール バーを表示して指定する文字列に一致する行を除外します。 |
| eeFindReplaceCase | 大文字と小文字を区別して検索します。 |
| eeFindReplaceEscSeq | 文字列をエスケープ シーケンスで指定します。eeFindReplaceRegExp と組み合わせて指定できません。 |
| eeFindReplaceOnlyWord | 単語のみを検索します。 |
| eeFindReplaceRegExp | 文字列を正規表現で指定します。eeFindReplaceEscSeq と組み合わせて指定できません。 |
| eeFindWholeString | 文字列全体に一致します。 |

`xBegin`

検索したいテキストの開始位置のインデックスを論理文字単位で指定します。テキストの最後から数えて xEnd で指定する場合には 0
を指定します。このフィールドを有効にするには iColumn パラメーターに -1 を指定する必要があります。

`xEnd`

検索したいテキストの終了位置のインデックスを論理文字単位で指定します。最後まで全部を検索する場合には 0
を指定します。このフィールドを有効にするには iColumn パラメーターに -1 を指定する必要があります。

`strReplace`

置き換える文字列を指定します。

`nExFlags`

次の値を組み合わせて指定します。

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | ブックマークが設定された行のみ一致します。このフラグは eeExFindUnbookmarkedOnly と一緒に指定することはできません。 |
| eeExFindCrLf | 改行コードが CR+LF の行に一致します。このフラグは、eeExFindMatchNL と一緒に指定する必要があります。 |
| eeExFindCrOnly | 改行コードが CR のみの行に一致します。このフラグは、eeExFindMatchNL と一緒に指定する必要があります。 |
| eeExFindLfOnly | 改行コードが LF のみの行に一致します。このフラグは、eeExFindMatchNL と一緒に指定する必要があります。 |
| eeExFindMatchNL | 指定する改行コードに一致します。このフラグは、eeExFindCrLf、eeExFindCrOnly、eeExFindLfOnly、または eeExFindNLOthers と一緒に指定します。 |
| eeExFindNLOthers | 改行コードが存在しない行に一致します。これらの行には、ファイルの最終行、および改行コードなしで次の行に続く非常に長い行が含まれます。このフラグは、eeExFindMatchNL と一緒に指定する必要があります。 |
| eeExFindUnbookmarkedOnly | ブックマークが設定されていない行のみ一致します。このフラグは eeExFindBookmarkedOnly と一緒に指定することはできません。 |
| eeExFilterBegin | 開始フィルターを指定します。このフラグは eeExFilterEnd と一緒に指定することはできません。 |
| eeExFilterEnd | 終了フィルターを指定します。このフラグは eeExFilterBegin と一緒に指定することはできません。 |
| eeExFindLinkFile | `strFilter` が改行で分割された複数の検索文字列を含むリンク ファイルへのファイルのパスであることを指定します。行にタブ文字が含まれている場合、検索文字列はタブを含まない最初の文字列になります。 `strFilter` は EmEditor インストール パスからの相対パスにすることができます。%USERPROFILE% などの環境変数を含むこともできます。実行中のマクロ フォルダー内のファイルを指定するには、次のようにしてください。<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindNumberRange | [数値範囲表現](../../howto/search/number_range_syntax) に一致します。このフラグは、eeFindReplaceEscSeq または eeFindReplaceRegExp と一緒に指定することはできません。 |
| eeExFindFuzzy | あいまい一致を使用します。 |

## 解説

`xEnd` の位置の文字は検索されません。たとえば、最初の 5 文字を検索するには、`xBegin` に 1、`xEnd` に 6 を指定します。最後の 5 文字を検索するには、0 と 6 を指定します。

## 例

### \[JavaScript\]

次の例では、「apple」または「cherry」を含む行を表示します。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "cherry", true, 0, eeFindLogicalOr );
document.filters = fs;
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。`strReplace` および `nExFlags` パラメーターは Version 19.9 で追加されました。
