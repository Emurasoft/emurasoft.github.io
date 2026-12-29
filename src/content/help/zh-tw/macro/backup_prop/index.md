# BackupProp 物件

此物件包含 **組態屬性** 中 [**備份**頁面](../../dlg/properties/backup/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Backup`](../config/backup) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Folder`](folder) | 指定備份資料夾。不含反斜線的名稱（例如 "backup"）表示各檔案所在資料夾的子資料夾。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 指定是否在已有同名檔案時，為備份使用其他名稱。 |
| [`SaveToFolder`](save_to_folder) | 指定是否在每次儲存檔案時，將檔案的舊版本複製到備份資料夾。 |
| [`SaveToFolderIfRecycleFailed`](save_to_folder_if_recycle_failed) | 指定是否在磁碟機沒有資源回收筒時（例如網路磁碟機），將備份儲存到備份資料夾。 |
| [`SaveToSameFolder`](save_to_same_folder) | 指定是否在每次儲存檔案時，將檔案的舊版本保留在相同的資料夾中。 |
| [`UseRecycleBin`](use_recycle_bin) | 指定是否在每次儲存檔案時，將檔案的舊版本移到資源回收筒。 |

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
