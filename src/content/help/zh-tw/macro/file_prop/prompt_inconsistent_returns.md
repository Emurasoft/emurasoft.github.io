# PromptInconsistentReturns 屬性 (FileProp 物件)

指定是否在檔案包含不同的換行字元時顯示訊息。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **換行字元不一致時進行提示** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.PromptInconsistentReturns;
object.PromptInconsistentReturns = b;
```

### \[VBScript\]

```vbscript
b = object.PromptInconsistentReturns
object.PromptInconsistentReturns = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.PromptInconsistentReturns = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
