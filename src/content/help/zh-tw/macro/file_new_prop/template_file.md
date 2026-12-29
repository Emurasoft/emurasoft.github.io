# TemplateFile 屬性 (FileNewProp 物件)

指定範本檔案，新檔案會以該檔案的文字開始。僅當 [`UseTemplate`](use_template) 屬性為 true 時才會使用。與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **範本檔案** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.TemplateFile;
object.TemplateFile = s;
```

### \[VBScript\]

```vbscript
s = object.TemplateFile
object.TemplateFile = s
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileNew.TemplateFile = "C:\\Work\\template.txt";
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
