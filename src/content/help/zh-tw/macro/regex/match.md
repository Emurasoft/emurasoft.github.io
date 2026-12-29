# match 屬性 (Regex 物件)

檢索由 [`Find`](find) 或 [`Replace`](replace) 方法找到的最後一個符合的 [`Matches` 集合](../matches/index)。如果沒有找到符合，此屬性返回 null。

### \[JavaScript\]

```javascript
matches = reg.match;
```

### \[VBScript\]

```vbscript
Set matches = reg.match
```

## 範例

### \[JavaScript\]

以下範例會在使用 Find 方法之後顯示符合的字串。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Find( "apple 10" );
if( re.match ) {
	alert( re.match.Item( 0 ).Value );
}
```
