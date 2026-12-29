# MinDetectDelimiter 属性 (Csv 对象)

指定每行至少需要包含多少个分隔符，EmEditor 才会检测为此格式。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **要检测的最少分隔符数** 文本框对应。该值必须在 1 到 255 之间。

### \[JavaScript\]

```javascript
n = object.MinDetectDelimiter;
object.MinDetectDelimiter = n;
```

### \[VBScript\]

```vbscript
n = object.MinDetectDelimiter
object.MinDetectDelimiter = n
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).MinDetectDelimiter = 2;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
