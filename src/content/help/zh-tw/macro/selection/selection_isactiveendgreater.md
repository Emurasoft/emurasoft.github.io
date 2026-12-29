# IsActiveEndGreater 屬性 (Selection 物件)

表示活動點是否與底部點相同。

### \[JavaScript\]

```javascript
bGreater = document.selection.IsActiveEndGreater;
```

### \[VBScript\]

```vbscript
bGreater = document.selection.IsActiveEndGreater
```

## 範例

### \[JavaScript\]

以下範例會顯示游標位於選取範圍的開頭還是結尾。

```javascript
if( document.selection.IsActiveEndGreater ) {
	alert( "End" );
}
else {
	alert( "Start" );
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。
