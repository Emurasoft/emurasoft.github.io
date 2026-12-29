# match 属性 (Regex 对象)

检索由 [`Find`](find) 或 [`Replace`](replace) 方法找到的上次匹配的 [`Matches` 集合](../matches/index)。如果未找到匹配，此属性返回 null。

### \[JavaScript\]

```javascript
matches = reg.match;
```

### \[VBScript\]

```vbscript
Set matches = reg.match
```

## 示例

### \[JavaScript\]

下面的示例在调用 Find 方法后显示匹配的字符串。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Find( "apple 10" );
if( re.match ) {
	alert( re.match.Item( 0 ).Value );
}
```
