# Config 屬性 (Document 物件)

檢索 [`Config` 物件](../config/index)。

### \[JavaScript\]

```javascript
cfg = document.Config;
```

### \[VBScript\]

```vbscript
Set cfg = document.Config
```

## 備註

此屬性檢索使用中文件的組態。

## 範例

### \[JavaScript\]

以下範例會將目前組態的 Tab 大小設定為 4，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
