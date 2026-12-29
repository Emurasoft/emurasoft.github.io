# Remove 方法 (HighlightList 集合)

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

指定以 1 為基準的整數為該項目的索引，或以字串指定項目的名稱 (不區分大小寫)。

## 範例

### \[JavaScript\]

以下範例會移除單字。

```javascript
cfg = document.Config;
cfg.Highlight.List.Remove( "TODO" );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
