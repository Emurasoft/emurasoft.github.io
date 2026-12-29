# Escape 属性 (Csv 对象)

指定是否将前面带有反斜杠的分隔符视为普通字符。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **使用转义字符** 复选框对应。

### \[JavaScript\]

```javascript
b = object.Escape;
object.Escape = b;
```

### \[VBScript\]

```vbscript
b = object.Escape
object.Escape = b
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).Escape = true;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
