# IsActiveEndGreater 属性 (Selection 对象)

表示活动点是否与底部点相同。

### \[JavaScript\]

```javascript
bGreater = document.selection.IsActiveEndGreater;
```

### \[VBScript\]

```vbscript
bGreater = document.selection.IsActiveEndGreater
```

## 示例

### \[JavaScript\]

下面的示例显示光标位于选区的开头还是末尾。

```javascript
if( document.selection.IsActiveEndGreater ) {
	alert( "End" );
}
else {
	alert( "Start" );
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。
