# Item 屬性 (Filters 集合)

為指定的索引檢索 [Filter 物件](../filter/index)。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 參數

`Index`

把項目的索引指定為以 1 為基準的整數。

## 範例

### \[JavaScript\]

以下範例會顯示所有篩選的字串。

```javascript
fs = document.filters;
str = "";
for( i = 1; i <= fs.Count; i++ ) {
	str += fs.Item( i ).Value + "\r\n";
}
alert( str );
```

## 版本

支援 EmEditor 16.0 或之後的版本。
