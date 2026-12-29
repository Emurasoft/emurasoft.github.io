# RenameIfSameNameExists 屬性 (AutoSaveProp 物件)

指定是否在已有同名檔案時，為自動儲存的檔案使用其他名稱。與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **如果相同檔名存在時，重新命名檔案** 核取方塊對應。

### \[JavaScript\]

```javascript
b = object.RenameIfSameNameExists;
object.RenameIfSameNameExists = b;
```

### \[VBScript\]

```vbscript
b = object.RenameIfSameNameExists
object.RenameIfSameNameExists = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.AutoSave.RenameIfSameNameExists = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
