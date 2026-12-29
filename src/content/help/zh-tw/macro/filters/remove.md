# Remove 方法 (Filters 集合)

從清單中移除篩選。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 參數

`Index`

把項目的索引指定為以 1 為基準的整數。

## 範例

### \[JavaScript\]

以下範例會移除最後一個篩選。

```javascript
fs = document.filters;
if( fs.Count > 0 ) {
	fs.Remove( fs.Count );
	document.filters = fs;
}
```

## 版本

支援 EmEditor 16.0 或之後的版本。
