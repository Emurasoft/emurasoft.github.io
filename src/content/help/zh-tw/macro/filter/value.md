# Value 屬性 (Filter 物件)

指定要搜尋的字串。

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

## 範例

### \[JavaScript\]

以下範例會顯示文件中所有篩選的字串。

```javascript
fs = document.filters;
str = "";
for( i = 1; i <= fs.Count; i++ ) {
	str += fs.Item( i ).Value + "\r\n";
}
alert( str );
```

## 版本

支援 EmEditor Professional Version 16.0 或之後的版本。
