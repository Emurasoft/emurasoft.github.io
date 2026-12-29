# AutoSaveProp 物件

此物件包含 **組態屬性** 中 [**自動儲存**頁面](../../dlg/properties/autosave/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`AutoSave`](../config/auto_save) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Enabled`](enabled) | 與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **自動儲存** 核取方塊對應。 |
| [`Folder`](folder) | 與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **自動儲存資料夾** 文字方塊對應。 |
| [`Interval`](interval) | 與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **間隔分鐘** 文字方塊對應。 |
| [`RenameIfSameNameExists`](rename_if_same_name_exists) | 與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **如果相同檔名存在時，重新命名檔案** 核取方塊對應。 |
| [`SaveToFolder`](save_to_folder) | 與組態屬性中 [**自動儲存** 頁面](../../dlg/properties/autosave/index) 上的 **儲存到自動儲存資料夾** 核取方塊對應。 |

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
