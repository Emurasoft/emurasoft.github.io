# Remove 方法 (Filters 集合)

从列表中删除筛选。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 参数

`Index`

把项目的索引指定为以 1 为基准的整数。

## 示例

### \[JavaScript\]

下面的示例删除最后一个筛选。

```javascript
fs = document.filters;
if( fs.Count > 0 ) {
	fs.Remove( fs.Count );
	document.filters = fs;
}
```

## 版本

支持 EmEditor 16.0 或之后的版本。
