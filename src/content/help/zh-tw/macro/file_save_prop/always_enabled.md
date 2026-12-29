# AlwaysEnabled 屬性 (FileSaveProp 物件)

指定是否在文件未變更時也能使用「儲存」命令。與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **總是允許儲存** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.AlwaysEnabled;
object.AlwaysEnabled = b;
```

### \[VBScript\]

```vbscript
b = object.AlwaysEnabled
object.AlwaysEnabled = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileSave.AlwaysEnabled = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
