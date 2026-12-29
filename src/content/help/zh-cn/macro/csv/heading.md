# Heading 属性 (Csv 对象)

指定顶部有多少行是列标题。与在自定义对话框中 [**CSV 格式** 页面](../../dlg/customize/csv/index) 上的 **列标题** 文本框对应。该值必须在 0 到 8 之间。

### \[JavaScript\]

```javascript
n = object.Heading;
object.Heading = n;
```

### \[VBScript\]

```vbscript
n = object.Heading
object.Heading = n
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Heading = 1;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
