# Pattern 屬性 (Regex 物件)

設定或檢索規則運算式模式。

### \[JavaScript\]

```javascript
s = reg.Pattern;
reg.Pattern = s;
```

### \[VBScript\]

```vbscript
s = reg.Pattern
reg.Pattern = s
```

## 範例

### \[JavaScript\]

以下範例會在第一行包含數字時顯示訊息。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
if( re.Find( document.GetLine( 1 ) ) ) {
	alert( "The line contains a number." );
}
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。
