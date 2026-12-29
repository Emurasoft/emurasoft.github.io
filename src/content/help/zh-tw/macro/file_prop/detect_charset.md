# DetectCharset 屬性 (FileProp 物件)

指定是否使用寫在檔案中的編碼，例如 HTML 中的 charset= 或 XML 中的 encoding=。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **偵測 HTML/XML 字元集** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.DetectCharset;
object.DetectCharset = b;
```

### \[VBScript\]

```vbscript
b = object.DetectCharset
object.DetectCharset = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.DetectCharset = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
