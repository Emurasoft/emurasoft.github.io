# Item 属性 (Filters 集合)

为指定的索引检索 [Filter 对象](../filter/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 参数

`Index`

把项目的索引指定为以 1 为基准的整数。

## 示例

### \[JavaScript\]

下面的示例显示所有筛选的字符串。

```javascript
fs = document.filters;
str = "";
for( i = 1; i <= fs.Count; i++ ) {
	str += fs.Item( i ).Value + "\r\n";
}
alert( str );
```

## 版本

支持 EmEditor 16.0 或之后的版本。
