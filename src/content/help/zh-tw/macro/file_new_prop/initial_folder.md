# InitialFolder 屬性 (FileNewProp 物件)

指定儲存新檔案時，「另存新檔」對話方塊所顯示的資料夾。僅當 [`SetInitialFolder`](set_initial_folder) 屬性為 true 時才會使用。與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **初始資料夾** 文字方塊相對應。

### \[JavaScript\]

```javascript
s = object.InitialFolder;
object.InitialFolder = s;
```

### \[VBScript\]

```vbscript
s = object.InitialFolder
object.InitialFolder = s
```

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.FileNew.InitialFolder = "C:\\Work";
cfg.Save();
```

## 版本

支援 EmEditor 14.1 或之後的版本。
