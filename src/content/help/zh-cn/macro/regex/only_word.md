# OnlyWord 属性 (Regex 对象)

设置或检索正则表达式是否仅匹配整个单词。

### \[JavaScript\]

```javascript
b = reg.OnlyWord;
reg.OnlyWord = b;
```

### \[VBScript\]

```vbscript
b = reg.OnlyWord
reg.OnlyWord = b
```

## 示例

### \[JavaScript\]

下面的示例查找单词 "app"，但不查找 "apple"。它显示 6，即第二个单词的位置。

```javascript
re = editor.regex;
re.Pattern = "app";
re.OnlyWord = true;
m = re.Find( "apple app" );
alert( m.Item( 0 ).FirstIndex );
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
