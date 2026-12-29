# Replace 属性 (Filter 对象)

指定用来替换找到的字符串的新字符串。[`BatchReplace`](../selection/batch_replace) 和 [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) 方法使用此字符串。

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

## 示例

### \[JavaScript\]

下面的示例准备两对单词，显示第二对，然后在文档中替换所有这些单词。

```javascript
fs = document.filters;
fs.Clear();
fs.AddReplace( "apple", "orange" );
fs.AddReplace( "banana", "melon" );
alert( fs.Item( 2 ).Value + " -> " + fs.Item( 2 ).Replace );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 版本

支持 EmEditor Professional 19.9 或之后的版本。
