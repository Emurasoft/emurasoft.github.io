# Name 属性 (Csv 对象)

检索或设置当前 Csv 对象的名称。名称的长度必须为 1 到 39 个字符。

### \[JavaScript\]

```javascript
s = object.Name;
object.Name = s;
```

### \[VBScript\]

```vbscript
s = object.Name
object.Name = s
```

## 示例

### \[JavaScript\]

下面的示例显示当前文档的 CSV 格式的名称。

```javascript
if( document.GetColumns() == 0 ) {
	alert( "Not in a CSV mode" );
}
else {
	alert( document.Csv.Name );
}
```

## 版本

支持 EmEditor 15.2 或之后的版本。
