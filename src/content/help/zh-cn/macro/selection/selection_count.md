# Count 属性 (Selection 对象)

获取在当前文档中所所选的数目。如果不处于多重选择模式，即使存在普通选择，此属性也始终返回 0。

### \[JavaScript\]

```javascript
NumOfSelections = document.selection.Count;
```

### \[VBScript\]

```vbscript
NumOfSelections = document.selection.Count
```

## 示例

### \[JavaScript\]

下面的示例选择所有 "apple"，并显示每个选区的行号。

```javascript
document.selection.Find( "apple", eeFindSelectAll );
str = "";
for( i = 1; i <= document.selection.Count; i++ ) {
	str += document.selection.GetTopPointY( eePosLogical, i ) + "\r\n";
}
alert( str );
```

## 版本

支持 EmEditor 13 或之后的版本。
