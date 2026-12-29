# DetectAll 屬性 (FileProp 物件)

指定是否在開啟檔案時，從所有可用的編碼中推測檔案的編碼。推測的結果可能不正確，尤其是較小的檔案。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **偵測全部** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.DetectAll;
object.DetectAll = b;
```

### \[VBScript\]

```vbscript
b = object.DetectAll
object.DetectAll = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.DetectAll = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
