# Average 属性 (Selection 对象)

获取所选内容中包含的数字的平均值。如果所有数字都是整数，则平均值为截去小数部分的整数。如果所选内容不包含数字，则返回 0。

### \[JavaScript\]

```javascript
v = document.selection.Average;
```

### \[VBScript\]

```vbscript
v = document.selection.Average
```

## 示例

### \[JavaScript\]

下面的示例显示第 3 列的平均值。

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Average );
```

## 版本

支持 EmEditor Professional v21.5 或之后的版本。
