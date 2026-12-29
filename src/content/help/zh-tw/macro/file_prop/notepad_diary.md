# NotepadDiary 屬性 (FileProp 物件)

指定是否在每次開啟以 .LOG 開頭的檔案時，在結尾加上日期和時間。與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **建立與記事本相容的日誌檔案** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.NotepadDiary;
object.NotepadDiary = b;
```

### \[VBScript\]

```vbscript
b = object.NotepadDiary
object.NotepadDiary = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.File.NotepadDiary = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
