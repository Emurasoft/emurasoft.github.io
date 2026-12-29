# LinesCell 属性 (Csv 对象)

指定一个单元格最多可以包含多少个换行符。仅当 [`AllowNL`](allow_nl) 属性为 true 时使用。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **一个单元格中的最大换行数** 文本框对应。该值必须在 1 到 10,000,000 之间。

### \[JavaScript\]

```javascript
n = object.LinesCell;
object.LinesCell = n;
```

### \[VBScript\]

```vbscript
n = object.LinesCell
object.LinesCell = n
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).LinesCell = 100;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
