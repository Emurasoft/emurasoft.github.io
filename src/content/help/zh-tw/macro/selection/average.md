# Average 屬性 (Selection 物件)

檢索所選內容中包含的數字的平均值。如果所有數字都是整數，平均值是捨去小數部分的整數。如果所選內容不包含數字，則返回 0。

### \[JavaScript\]

```javascript
v = document.selection.Average;
```

### \[VBScript\]

```vbscript
v = document.selection.Average
```

## 範例

### \[JavaScript\]

以下範例會顯示第 3 欄的平均值。

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Average );
```

## 版本

支援 EmEditor Professional v21.5 或之後的版本。
