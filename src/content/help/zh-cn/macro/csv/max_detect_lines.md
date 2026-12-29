# MaxDetectLines 属性 (Csv 对象)

指定 EmEditor 检查文件是否为此格式时，检查多少行。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **要检测的最大行数** 文本框对应。该值必须为 1 或更大。

### \[JavaScript\]

```javascript
n = object.MaxDetectLines;
object.MaxDetectLines = n;
```

### \[VBScript\]

```vbscript
n = object.MaxDetectLines
object.MaxDetectLines = n
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MaxDetectLines = 50;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
