# Count 屬性 (Selection 物件)

檢索在目前文件中所選取的數目。如果不處於多重選取模式，即使存在一般選取，此屬性也始終返回 0。

### \[JavaScript\]

```javascript
NumOfSelections = document.selection.Count;
```

### \[VBScript\]

```vbscript
NumOfSelections = document.selection.Count
```

## 範例

### \[JavaScript\]

以下範例會選取所有「apple」，並顯示每個選取範圍的行號。

```javascript
document.selection.Find( "apple", eeFindSelectAll );
str = "";
for( i = 1; i <= document.selection.Count; i++ ) {
	str += document.selection.GetTopPointY( eePosLogical, i ) + "\r\n";
}
alert( str );
```

## 版本

支援 EmEditor 13 或之後的版本。
