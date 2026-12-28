# RearrangeColumns 方法 (Document 对象)

重排 CSV 列。

### \[JavaScript\]

```javascript
document.RearrangeColumns( strColumns );
```

### \[VBScript\]

```vbscript
document.RearrangeColumns strColumns
```

## 参数

`strColumns`

指定一个字符串来指示要重新排列的列的顺序。例如，"1, 3, 5" 表示结果将包括原始 CSV 文档的第一列，第三列，和第五列。

## 示例

### \[JavaScript\]

下面的示例将第 3 列移动到第一列。

```javascript
document.RearrangeColumns( "3,1,2" );
```

## 版本

支持 EmEditor Professional v22.1 或之后的版本。
