# PromptNull 屬性 (FileProp 物件)

指定是否在檔案包含空值字元時顯示訊息。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **發現空值字元時進行提示** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.PromptNull;
object.PromptNull = b;
```

### \[VBScript\]

```vbscript
b = object.PromptNull
object.PromptNull = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.PromptNull = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
