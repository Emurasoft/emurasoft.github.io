# Flags 属性 (Regex 对象)

设置或检索搜索标志。[`IgnoreCase`](ignore_case) 和 [`OnlyWord`](only_word) 属性会更改此值中的 eeFindReplaceCase 和 eeFindReplaceOnlyWord 标志。

### \[JavaScript\]

```javascript
n = reg.Flags;
reg.Flags = n;
```

### \[VBScript\]

```vbscript
n = reg.Flags
reg.Flags = n
```

## 示例

### \[JavaScript\]

下面的示例只查找整个单词，并区分大小写。

```javascript
re = editor.regex;
re.Flags = eeFindReplaceRegExp | eeFindReplaceCase | eeFindReplaceOnlyWord;
re.Pattern = "IT";
alert( re.Find( "it ITEM IT" ).Item( 0 ).FirstIndex );
```

## 版本

支持 EmEditor Professional Version 26.1 或之后的版本。
