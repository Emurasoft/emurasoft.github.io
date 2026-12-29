# SetInitialFolder 屬性 (FileNewProp 物件)

指定是否在儲存新檔案時，於「另存新檔」對話方塊中顯示 [`InitialFolder`](initial_folder) 屬性的資料夾。與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **設定初始資料夾** 核取方塊相對應。

### \[JavaScript\]

```javascript
b = object.SetInitialFolder;
object.SetInitialFolder = b;
```

### \[VBScript\]

```vbscript
b = object.SetInitialFolder
object.SetInitialFolder = b
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileNew.SetInitialFolder = true;
cfg.Save();
```

## 版本

支援 EmEditor 14.1 或之後的版本。
