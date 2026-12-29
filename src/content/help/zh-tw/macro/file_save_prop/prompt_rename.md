# PromptRename 屬性 (FileSaveProp 物件)

指定是否在重新命名檔案時，於刪除舊檔案之前顯示訊息。與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **更名時在刪除舊檔前提示** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.PromptRename;
object.PromptRename = b;
```

### \[VBScript\]

```vbscript
b = object.PromptRename
object.PromptRename = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.PromptRename = true;
cfg.Save();
```

## 版本

支援 EmEditor 13 或之後的版本。
