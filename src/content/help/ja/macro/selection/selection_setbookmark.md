# SetBookmark メソッド (Selection オブジェクト)

カーソル位置にブックマークを設定します。

### \[JavaScript\]

```javascript
document.selection.SetBookmark();
```

### \[VBScript\]

```vbscript
document.selection.SetBookmark
```

## 例

### \[JavaScript\]

次の例では、「apple」を含む各行にブックマークを設定します。

```javascript
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.SetBookmark();
	}
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
