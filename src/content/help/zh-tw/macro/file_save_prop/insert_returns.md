# InsertReturns 屬性 (FileSaveProp 物件)

指定是否在儲存檔案時，於自動換行的位置插入換行字元。與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **儲存時插入換行字元** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.InsertReturns;
object.InsertReturns = b;
```

### \[VBScript\]

```vbscript
b = object.InsertReturns
object.InsertReturns = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.InsertReturns = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
