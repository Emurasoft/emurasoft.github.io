# UseTemplate 屬性 (FileNewProp 物件)

指定是否讓新檔案以範本檔案的文字開始。與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **使用範本** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.UseTemplate;
object.UseTemplate = b;
```

### \[VBScript\]

```vbscript
b = object.UseTemplate
object.UseTemplate = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileNew.UseTemplate = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
