# writeln 方法 (OutputBar 物件)

附加一個字串和一個新行到輸出列上。

### \[JavaScript\]

```javascript
OutputBar.writeln( str );
```

### \[VBScript\]

```vbscript
OutputBar.writeln str
```

## 參數

`str`

指定要附加的字串。

## 範例

### \[JavaScript\]

以下範例會寫入包含「apple」的行及其行號。

```javascript
OutputBar.Visible = true;
OutputBar.Clear();
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) >= 0 ) {
		OutputBar.writeln( y + ": " + document.GetLine( y ) );
	}
}
```

## 版本

支援 EmEditor 7.00 或之後的版本。
