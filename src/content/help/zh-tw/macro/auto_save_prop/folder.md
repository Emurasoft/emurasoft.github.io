# Folder 屬性 (AutoSaveProp 物件)

指定用來存放自動儲存檔案的資料夾。僅當 [`SaveToFolder`](save_to_folder) 屬性為 true 時才會使用。與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **自動儲存資料夾** 文字方塊對應。

### \[JavaScript\]

```javascript
s = object.Folder;
object.Folder = s;
```

### \[VBScript\]

```vbscript
s = object.Folder
object.Folder = s
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.AutoSave.Folder = "C:\\AutoSave";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
