# Sum 屬性 (Selection 物件)

檢索所選內容中包含的數字的總和。

### \[JavaScript\]

```javascript
v = document.selection.Sum;
```

### \[VBScript\]

```vbscript
v = document.selection.Sum
```

## 範例

### \[JavaScript\]

以下範例會顯示第 3 欄的總和與平均值。

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Sum + " / " + document.selection.Average );
```

## 版本

支援 EmEditor Professional v21.5 或之後的版本。
