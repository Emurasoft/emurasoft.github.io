# DeleteEmpty 屬性 (FileSaveProp 物件)

指定是否在儲存空的文件時刪除檔案。與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **儲存時刪除空檔案** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.DeleteEmpty;
object.DeleteEmpty = b;
```

### \[VBScript\]

```vbscript
b = object.DeleteEmpty
object.DeleteEmpty = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteEmpty = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
