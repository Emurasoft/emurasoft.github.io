# FileSave 屬性 (Config 物件)

檢索 [FileSaveProp 物件](../file_save_prop/index)。

### \[JavaScript\]

```javascript
obj = object.FileSave;
```

### \[VBScript\]

```vbscript
Set obj = object.FileSave
```

## 範例

### \[JavaScript\]

以下範例會在每次儲存檔案時刪除行尾的空格。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
