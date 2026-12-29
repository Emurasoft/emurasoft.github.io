# FileNew 屬性 (Config 物件)

檢索 [FileNewProp 物件](../file_new_prop/index)。

### \[JavaScript\]

```javascript
obj = object.FileNew;
```

### \[VBScript\]

```vbscript
Set obj = object.FileNew
```

## 範例

### \[JavaScript\]

以下範例會將新檔案的編碼設定為 UTF-8。

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
