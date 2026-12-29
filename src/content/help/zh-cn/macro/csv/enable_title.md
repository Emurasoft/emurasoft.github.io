# EnableTitle 属性 (Csv 对象)

指定是否在该格式的工具栏按钮上显示 [`Title`](title) 属性的文本。与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **工具栏按钮标题** 复选框对应。

### \[JavaScript\]

```javascript
b = object.EnableTitle;
object.EnableTitle = b;
```

### \[VBScript\]

```vbscript
b = object.EnableTitle
object.EnableTitle = b
```

## 示例

### \[JavaScript\]

下面的示例更改第一个 CSV 格式的此设置。

```javascript
csvs = editor.CsvList;
csvs.Item( 1 ).EnableTitle = true;
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
