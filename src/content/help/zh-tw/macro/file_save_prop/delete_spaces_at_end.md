# DeleteSpacesAtEnd 屬性 (FileSaveProp 物件)

指定是否在每次儲存檔案時刪除行尾的空格。與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **刪除行尾空格** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.DeleteSpacesAtEnd;
object.DeleteSpacesAtEnd = b;
```

### \[VBScript\]

```vbscript
b = object.DeleteSpacesAtEnd
object.DeleteSpacesAtEnd = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
