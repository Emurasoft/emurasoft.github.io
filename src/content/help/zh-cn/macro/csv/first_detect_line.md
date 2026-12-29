# FirstDetectLine 属性 (Csv 对象)

指定 EmEditor 检查文件是否为此格式时，从哪一行开始检查。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **要检测的首行** 文本框对应。该值是从 1 开始的行号，范围为 1 到 100。

### \[JavaScript\]

```javascript
n = object.FirstDetectLine;
object.FirstDetectLine = n;
```

### \[VBScript\]

```vbscript
n = object.FirstDetectLine
object.FirstDetectLine = n
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).FirstDetectLine = 3;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
