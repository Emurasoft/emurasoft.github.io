# AutoSave 屬性 (Config 物件)

檢索 [AutoSaveProp 物件](../auto_save_prop/index)。

### \[JavaScript\]

```javascript
obj = object.AutoSave;
```

### \[VBScript\]

```vbscript
Set obj = object.AutoSave
```

## 範例

### \[JavaScript\]

以下範例會開啟自動儲存，每 5 分鐘儲存一次。

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
