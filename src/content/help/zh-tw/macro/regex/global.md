# Global 屬性 (Regex 物件)

設定或檢索 `Find` 是否從上一個符合的位置繼續搜尋，以及 `Replace` 是否取代所有符合的字串。預設值為 false。

### \[JavaScript\]

```javascript
b = reg.Global;
reg.Global = b;
```

### \[VBScript\]

```vbscript
b = reg.Global
reg.Global = b
```

## 範例

### \[JavaScript\]

以下範例會顯示第一行中的所有數字。如果 Global 為 true，Find 方法會從上一個符合字串的結尾開始搜尋。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
str = document.GetLine( 1 );
while( m = re.Find( str ) ) {
	alert( m.Item( 0 ).Value );
}
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。
