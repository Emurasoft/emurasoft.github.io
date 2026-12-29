# Replace プロパティ (Filter オブジェクト)

見つかった文字列を置き換える、置換後の文字列を指定します。[`BatchReplace`](../selection/batch_replace) メソッドと [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) メソッドで使用されます。

### \[JavaScript\]

```javascript
s = item.Replace;
item.Replace = s;
```

### \[VBScript\]

```vbscript
s = item.Replace
item.Replace = s
```

## 例

### \[JavaScript\]

次の例では、単語の組を 2 つ用意し、2 番目の組を表示してから、文書内のすべての単語を置換します。

```javascript
fs = document.filters;
fs.Clear();
fs.AddReplace( "apple", "orange" );
fs.AddReplace( "banana", "melon" );
alert( fs.Item( 2 ).Value + " -> " + fs.Item( 2 ).Replace );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## バージョン

EmEditor Professional Version 19.9 以上で利用できます。
