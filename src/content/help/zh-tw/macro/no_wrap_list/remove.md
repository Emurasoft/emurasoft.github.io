# Remove 方法 (NoWrapList 集合)

從清單中移除單字。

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

指定項目索引為以 1 為基準的整數，或以字串指定項目的名稱 (不區分大小寫)。

## 範例

### \[JavaScript\]

以下範例會新增單字，然後將其移除。

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Remove( "New York" );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
