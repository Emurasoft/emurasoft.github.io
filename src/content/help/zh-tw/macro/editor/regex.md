# regex 屬性 (Editor 物件)

檢索 [`Regex` 物件](../regex/index)。

### \[JavaScript\]

```javascript
reg = editor.regex;
```

### \[VBScript\]

```vbscript
Set reg = editor.regex
```

## 範例

### \[JavaScript\]

以下範例會顯示第一行中的第一個數字。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 0 ).Value );
}
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。
