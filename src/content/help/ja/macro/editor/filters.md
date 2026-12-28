# filters プロパティ (Editor オブジェクト)

[Filters コレクション](../filters/index) を返します。

### \[JavaScript\]

```javascript
f = editor.filters;
```

### \[VBScript\]

```vbscript
Set f = editor.filters
```

## 例

### \[JavaScript\]

次の例では、2 つの文字列を一度に置換します。

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange", eeFindReplaceCase );
fs.AddReplace( "banana", "lemon", eeFindReplaceCase );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## バージョン

EmEditor Professional Version 19.9 以上で利用できます。
