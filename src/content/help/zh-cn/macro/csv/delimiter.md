# Delimiter 属性 (Csv 对象)

检索或设置当前 Csv 对象的分隔符。分隔符的长度必须为 1 到 39 个字符。

### \[JavaScript\]

```javascript
s = object.Delimiter;
object.Delimiter = s;
```

### \[VBScript\]

```vbscript
s = object.Delimiter
object.Delimiter = s
```

## 示例

### \[JavaScript\]

下面的示例在输出栏中列出所有 CSV 格式的名称和分隔符。

```javascript
OutputBar.Visible = true;
csvs = editor.CsvList;
for( i = 1; i <= csvs.Count; i++ ) {
	OutputBar.writeln( csvs.Item( i ).Name + ": " + csvs.Item( i ).Delimiter );
}
```

## 版本

支持 EmEditor 15.2 或之后的版本。
