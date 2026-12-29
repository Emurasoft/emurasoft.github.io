# AllowNL 属性 (Csv 对象)

指定是否允许引号内的单元格包含换行符。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **允许换行符在引号内** 复选框对应。

### \[JavaScript\]

```javascript
b = object.AllowNL;
object.AllowNL = b;
```

### \[VBScript\]

```vbscript
b = object.AllowNL
object.AllowNL = b
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).AllowNL = true;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
