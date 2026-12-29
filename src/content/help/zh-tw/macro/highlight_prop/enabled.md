# Enabled 屬性 (HighlightProp 物件)

指定是否醒目提示 [`List`](list) 屬性中的單字。與組態屬性中 [**醒目提示 (1)** 頁面](../../dlg/properties/highlight1/index) 上的 **啟用關鍵字醒目提示** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
