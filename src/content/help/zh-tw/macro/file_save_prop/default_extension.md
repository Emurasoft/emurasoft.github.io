# DefaultExtension 屬性 (FileSaveProp 物件)

指定在「另存新檔」對話方塊中未輸入副檔名時，EmEditor 要加上的副檔名。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **預設副檔名** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.DefaultExtension;
object.DefaultExtension = s;
```

### \[VBScript\]

```vbscript
s = object.DefaultExtension
object.DefaultExtension = s
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.DefaultExtension = "txt";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
