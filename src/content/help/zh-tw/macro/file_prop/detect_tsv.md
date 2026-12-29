# DetectTSV 屬性 (FileProp 物件)

指定是否在檔案符合第二個 CSV 格式時，以該 CSV 模式開啟檔案。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **要偵測的 CSV 檔案** 清單方塊中的第二個 CSV 格式相對應。

### \[JavaScript\]

```javascript
b = object.DetectTSV;
object.DetectTSV = b;
```

### \[VBScript\]

```vbscript
b = object.DetectTSV
object.DetectTSV = b
```

## 備註

此屬性套用至 **自訂** 對話方塊的 [**CSV 格式** 頁面](../../dlg/customize/csv/index) 中定義的第二個 CSV 格式。預設情況下，第二個 CSV 格式是 **Tab 分隔**。

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.DetectTSV = true;
cfg.Save();
```

## 版本

支援 EmEditor 9.00 或之後的版本。
