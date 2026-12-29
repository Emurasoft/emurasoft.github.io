# SetBookmark 方法 (Selection 物件)

在游標位置處設一個書籤。

### \[JavaScript\]

```javascript
document.selection.SetBookmark();
```

### \[VBScript\]

```vbscript
document.selection.SetBookmark
```

## 範例

### \[JavaScript\]

以下範例會在每個包含「apple」的行上設定書籤。

```javascript
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.SetBookmark();
	}
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
