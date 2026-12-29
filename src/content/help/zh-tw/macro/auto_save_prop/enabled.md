# Enabled 屬性 (AutoSaveProp 物件)

指定是否定期自動儲存文件。與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **自動儲存** 核取方塊對應。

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
cfg.AutoSave.Enabled = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
