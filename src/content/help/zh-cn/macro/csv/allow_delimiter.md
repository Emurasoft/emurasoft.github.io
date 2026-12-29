# AllowDelimiter 属性 (Csv 对象)

指定是否允许引号内的单元格包含分隔符。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **允许分隔符在引号内** 复选框对应。

### \[JavaScript\]

```javascript
b = object.AllowDelimiter;
object.AllowDelimiter = b;
```

### \[VBScript\]

```vbscript
b = object.AllowDelimiter
object.AllowDelimiter = b
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).AllowDelimiter = true;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
