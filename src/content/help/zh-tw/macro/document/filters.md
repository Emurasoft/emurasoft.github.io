# filters 屬性 (Document 物件)

擷取或設定 [`Filters` 集合](../filters/index)。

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

## 備註

此屬性會返回篩選的複本。變更集合之後，請將集合重新指派給此屬性。

## 範例

### \[JavaScript\]

以下範例只顯示包含「apple」但不包含「10」的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "10", true, 0, eeFindNegative );
document.filters = fs;
```

## 版本

支援 EmEditor Professional 16.0 或之後的版本。
