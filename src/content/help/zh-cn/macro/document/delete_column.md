# DeleteColumn 方法 (Document 对象)

删除 CSV 模式中指定的列。

### \[JavaScript\]

```javascript
document.DeleteColumn( iColumn1, [ iColumn2 ] );
```

### \[VBScript\]

```vbscript
document.DeleteColumn iColumn1, [ iColumn2 ]
```

## 参数

`iColumn1`

指定要删除的第一列。列号从 1 开始。

`iColumn2`

指定要删除的最后一列。如果省略，只有 `iColumn1` 指定的列会被删除。

## 示例

以下示例会删除第 3 到 5 列。

### \[JavaScript\]

```javascript
document.DeleteColumn( 3, 5 );
```

### \[VBScript\]

```vbscript
document.DeleteColumn 3, 5
```

## 版本

支持 EmEditor Professional 21.0 或之后的版本。
