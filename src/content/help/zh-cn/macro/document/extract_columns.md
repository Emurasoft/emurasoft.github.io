# ExtractColumns 方法 (Document 对象)

提取 CSV 文档中的指定列并创建新文档。

### \[JavaScript\]

```javascript
document.ExtractColumns( strColumns );
```

### \[VBScript\]

```vbscript
document.ExtractColumns strColumns
```

## 参数

`strColumns`

指定要包含在输出文档中的列的字符串。此值是以逗号分隔的列的组合。每列可以是列的第一行，也可以是冒号 (:) 后跟列的索引。例如，":1,:3" 将输出活动文档的第一列和第三列，"first\_name,last\_name" 将输出第一行与 "first\_name" 或 "last\_name" 匹配的列。用 "+" 代替 "," 可与前一列连接，用 "\|" 代替 "," 可使用第一个非空值。

## 示例

### \[JavaScript\]

下面的示例将第 1 列和第 3 列提取到新文档中。

```javascript
document.ExtractColumns( ":1,:3" );
```

## 版本

支持 EmEditor Professional 18.4 或之后的版本。
