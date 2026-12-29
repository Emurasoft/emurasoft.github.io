# PromptUnicode 屬性 (FileSaveProp 物件)

指定是否在文件包含編碼中沒有的字元時顯示訊息。與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **當儲存 Unicode 為 ANSI 時提示** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.PromptUnicode;
object.PromptUnicode = b;
```

### \[VBScript\]

```vbscript
b = object.PromptUnicode
object.PromptUnicode = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.PromptUnicode = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
