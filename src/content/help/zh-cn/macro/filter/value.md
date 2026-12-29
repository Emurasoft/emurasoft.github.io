# Value 属性 (Filter 对象)

指定要搜索的字符串。

### \[JavaScript\]

```javascript
s = item.Value;
item.Value = s;
```

### \[VBScript\]

```vbscript
s = item.Value
item.Value = s
```

## 示例

### \[JavaScript\]

下面的示例显示文档中所有筛选的字符串。

```javascript
fs = document.filters;
str = "";
for( i = 1; i <= fs.Count; i++ ) {
	str += fs.Item( i ).Value + "\r\n";
}
alert( str );
```

## 版本

支持 EmEditor Professional Version 16.0 或之后的版本。
