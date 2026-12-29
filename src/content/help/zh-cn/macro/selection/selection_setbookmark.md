# SetBookmark 方法 (Selection 对象)

在光标位置处设一个书签。

### \[JavaScript\]

```javascript
document.selection.SetBookmark();
```

### \[VBScript\]

```vbscript
document.selection.SetBookmark
```

## 示例

### \[JavaScript\]

下面的示例为每个包含 "apple" 的行设置书签。

```javascript
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.SetBookmark();
	}
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
