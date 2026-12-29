# Replace 屬性 (Filter 物件)

指定用來取代找到字串的字串。[`BatchReplace`](../selection/batch_replace) 和 [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) 方法會使用此屬性。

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

## 範例

### \[JavaScript\]

以下範例會準備兩組單字並顯示第二組，然後在文件中取代所有單字。

```javascript
fs = document.filters;
fs.Clear();
fs.AddReplace( "apple", "orange" );
fs.AddReplace( "banana", "melon" );
alert( fs.Item( 2 ).Value + " -> " + fs.Item( 2 ).Replace );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 版本

支援 EmEditor Professional 19.9 或之後的版本。
