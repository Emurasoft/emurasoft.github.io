# NameUntitled 屬性 (FileSaveProp 物件)

指定是否將未命名文件的第一行作為檔案名稱。與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **自動命名未命名的文件** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.NameUntitled;
object.NameUntitled = b;
```

### \[VBScript\]

```vbscript
b = object.NameUntitled
object.NameUntitled = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.NameUntitled = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
