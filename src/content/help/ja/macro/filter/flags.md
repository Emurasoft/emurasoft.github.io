# Flags プロパティ (Filter オブジェクト)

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

### \[JavaScript\]

```javascript
flags = item.Flags;
item.Flags = flags;
```

### \[VBScript\]

```vbscript
n = item.Flags
item.Flags = n
```

## 例

### \[JavaScript\]

次の例では、最初のフィルターに一致する行を、表示する代わりに隠します。

```javascript
fs = document.filters;
fs.Item( 1 ).Flags = fs.Item( 1 ).Flags | eeFindNegative;
document.filters = fs;
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
