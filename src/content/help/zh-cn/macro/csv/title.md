# Title 属性 (Csv 对象)

指定该格式的工具栏按钮的文本。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **工具栏按钮标题** 文本框对应。标题的长度必须为 1 到 39 个字符。

### \[JavaScript\]

```javascript
s = object.Title;
object.Title = s;
```

### \[VBScript\]

```vbscript
s = object.Title
object.Title = s
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Title = "CSV";
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
