# ExFlags プロパティ (Filter オブジェクト)

次の値を組み合わせて指定します。

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | ブックマークが設定された行のみ一致します。このフラグは eeExFindUnbookmarkedOnly と一緒に指定することはできません。 |
| eeExFindCrLf | 改行コードが CR+LF の行に一致します。このフラグは、eeExFindMatchNL と一緒に指定する必要があります。 |
| eeExFindCrOnly | 改行コードが CR のみの行に一致します。このフラグは、eeExFindMatchNL と一緒に指定する必要があります。 |
| eeExFindFuzzy | あいまい一致を使用します。 |
| eeExFindLfOnly | 改行コードが LF のみの行に一致します。このフラグは、eeExFindMatchNL と一緒に指定する必要があります。 |
| eeExFindLinkFile | `Value` プロパティが、改行で分割された複数の検索文字列を含むリンク ファイルへのファイルのパスであることを指定します。 |
| eeExFindMatchNL | 指定する改行コードに一致します。このフラグは、eeExFindCrLf、eeExFindCrOnly、eeExFindLfOnly、または eeExFindNLOthers と一緒に指定します。 |
| eeExFindNLOthers | 改行コードが存在しない行に一致します。これらの行には、ファイルの最終行、および改行コードなしで次の行に続く非常に長い行が含まれます。このフラグは、eeExFindMatchNL と一緒に指定する必要があります。 |
| eeExFindNumberRange | [数値範囲表現](../../howto/search/number_range_syntax) に一致します。このフラグは、eeFindReplaceEscSeq または eeFindReplaceRegExp と一緒に指定することはできません。 |
| eeExFindUnbookmarkedOnly | ブックマークが設定されていない行のみ一致します。このフラグは eeExFindBookmarkedOnly と一緒に指定することはできません。 |
| eeExFilterBegin | 開始フィルターを指定します。このフラグは eeExFilterEnd と一緒に指定することはできません。 |
| eeExFilterEnd | 終了フィルターを指定します。このフラグは eeExFilterBegin と一緒に指定することはできません。 |

### \[JavaScript\]

```javascript
flags = item.ExFlags;
item.ExFlags = flags;
```

### \[VBScript\]

```vbscript
n = item.ExFlags
item.ExFlags = n
```

## 例

### \[JavaScript\]

次の例では、20 以上の数値を含む行だけを表示します。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "[20,)", true );
fs.Item( 1 ).ExFlags = eeExFindNumberRange;
document.filters = fs;
```

## バージョン

EmEditor Professional Version 19.9 以上で利用できます。
