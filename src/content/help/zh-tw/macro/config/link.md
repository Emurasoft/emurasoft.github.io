# Link 屬性 (Config 物件)

檢索 [LinkProp 物件](../link_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Link;
```

### \[VBScript\]

```vbscript
Set obj = object.Link
```

## 範例

### \[JavaScript\]

以下範例會設定為必須按兩下才能開啟連結。

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
