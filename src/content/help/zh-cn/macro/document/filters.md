# filters 属性 (Document 对象)

检索或设置 [`Filters` 集合](../filters/index)。

### \[JavaScript\]

```javascript
fs = document.filters;
document.filters = fs;
```

### \[VBScript\]

```vbscript
Set fs = document.filters
document.filters = fs
```

## 备注

此属性返回筛选的副本。更改集合后，请将其重新分配给此属性。

## 示例

### \[JavaScript\]

下面的示例只显示包含 "apple" 但不包含 "10" 的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "10", true, 0, eeFindNegative );
document.filters = fs;
```

## 版本

支持 EmEditor Professional 16.0 或之后的版本。
