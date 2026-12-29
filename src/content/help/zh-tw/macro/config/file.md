# File 屬性 (Config 物件)

檢索 [FileProp 物件](../file_prop/index)。

### \[JavaScript\]

```javascript
obj = object.File;
```

### \[VBScript\]

```vbscript
Set obj = object.File
```

## 範例

### \[JavaScript\]

以下範例會讓 EmEditor 在開啟檔案時偵測 UTF-8 和其他編碼。

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
