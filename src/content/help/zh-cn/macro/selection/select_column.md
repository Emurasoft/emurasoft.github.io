# SelectColumn 方法 (Selection 对象)

在 CSV 模式中选择指定的列。

### \[JavaScript\]

```javascript
document.selection.SelectColumn( iColumn [, iColumn2 [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.SelectColumn iColumn [, iColumn2 [, nFlags ] ]
```

## 参数

`iColumn`

指定要选择的第一列的索引 (从 1 开始)。

`iColumn2`

可选。指定要选择的最后一列的索引 (从 1 开始)。如果指定 0 或省略，则仅选择 `iColumn` 列。

`nFlags`

可选。指定 0 或下列值：

|     |     |
| --- | --- |
| eeNoHeadings | 选取内容排除标题。 |

## 返回值

此方法不返回值。

## 示例

### \[JavaScript\]

下面的示例选择 CSV 文档的第 1 列和第 2 列。

```javascript
document.selection.SelectColumn( 1, 2 );
```

## 版本

支持 EmEditor Professional 21.0 或之后的版本。
