# RowHeading 属性 (Csv 对象)

指定左侧有多少列是行标题。与在自定义对话框中 [**CSV 格式** 页面](../../dlg/customize/csv/index) 上的 **行标题** 文本框对应。该值必须在 0 到 8 之间。

### \[JavaScript\]

```javascript
n = object.RowHeading;
object.RowHeading = n;
```

### \[VBScript\]

```vbscript
n = object.RowHeading
object.RowHeading = n
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).RowHeading = 1;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor Profesional 22.0 或之后的版本。
