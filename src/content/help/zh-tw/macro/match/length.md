# Length 屬性 (Match 物件)

一個包含符合字串總長度的唯讀值。

### \[JavaScript\]

```javascript
l = m.Length;
```

### \[VBScript\]

```vbscript
l = m.Length
```

## 範例

### \[JavaScript\]

以下範例會選取第一行中的第一個數字。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	x = m.Item( 0 ).FirstIndex + 1;
	document.selection.SetActivePoint( eePosLogical, x, 1 );
	document.selection.SetActivePoint( eePosLogical, x + m.Item( 0 ).Length, 1, true );
}
```

## 版本

支援 EmEditor Professional Version 15.9 或之後的版本。
