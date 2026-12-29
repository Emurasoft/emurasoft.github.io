# BackupProp 物件

此物件包含 **組態屬性** 中 [**備份**頁面](../../dlg/properties/backup/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Backup`](../config/backup) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Folder`](folder) | 與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **備份資料夾** 文字方塊對應。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **如果相同檔名存在時，重新命名檔案** 核取方塊對應。 |
| [`SaveToFolder`](save_to_folder) | 與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **儲存到備份資料夾** 核取方塊對應。 |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | 與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **資源回收筒不可用，儲存到備份資料夾** 核取方塊對應。 |
| [`SaveToSameFolder`](save_to_same_folder) | 與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **儲存備份檔案到相同的資料夾** 核取方塊對應。 |
| [`UseRecycleBin`](use_recycle_bin) | 與組態屬性中 [**備份** 頁面](../../dlg/properties/backup/index) 上的 **儲存備份到資源回收筒** 核取方塊對應。 |

## 範例

### \[JavaScript\]

以下範例會將備份儲存到資源回收筒。

```javascript
cfg = document.Config;
cfg.Backup.UseRecycleBin = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
folder
rename_if_same_name_exists
save_to_folder
save_to_folder_if_recycle_failed
save_to_same_folder
use_recycle_bin
```
