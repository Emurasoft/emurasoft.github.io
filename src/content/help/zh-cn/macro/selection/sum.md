# Sum 属性 (Selection 对象)

获取所选内容中包含的数字的总和。

### \[JavaScript\]

```javascript
v = document.selection.Sum;
```

### \[VBScript\]

```vbscript
v = document.selection.Sum
```

## 示例

### \[JavaScript\]

下面的示例显示第 3 列的总和与平均值。

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Sum + " / " + document.selection.Average );
```

## 版本

支持 EmEditor Professional v21.5 或之后的版本。
