# AutoSaveProp 物件

此物件包含 **組態屬性** 中 [**自動儲存**頁面](../../dlg/properties/autosave/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`AutoSave`](../config/auto_save) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Enabled`](enabled) | 指定是否定期自動儲存文件。 |
| [`Folder`](folder) | 指定用來存放自動儲存檔案的資料夾。僅當 [`SaveToFolder`](save_to_folder) 屬性為 true 時才會使用。 |
| [`Interval`](interval) | 指定自動儲存文件的間隔，以分鐘為單位。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 指定是否在已有同名檔案時，為自動儲存的檔案使用其他名稱。 |
| [`SaveToFolder`](save_to_folder) | 指定是否將檔案自動儲存到自動儲存資料夾，而不取代原始檔案。僅當此屬性為 true 時，才會儲存未命名的文件。 |

## 範例

### \[JavaScript\]

以下範例會開啟自動儲存，每 5 分鐘儲存一次。

```javascript
cfg = document.Config;
cfg.AutoSave.Enabled = true;
cfg.AutoSave.Interval = 5;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
enabled
folder
interval
rename_if_same_name_exists
save_to_folder
```
