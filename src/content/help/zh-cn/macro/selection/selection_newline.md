# NewLine 方法 (Selection 对象)

在光标处插入指定的新行数。

### \[JavaScript\]

```javascript
document.selection.NewLine( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.NewLine [ nCount ]
```

## 参数

`nCount`

可选项。指定光标位置处的新行数。默认值是 1。

## 示例

### \[JavaScript\]

下面的示例插入两个换行符。

```javascript
document.selection.NewLine( 2 );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
