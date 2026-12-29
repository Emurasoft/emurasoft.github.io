# FileSaveProp 物件

此物件包含 **組態屬性** 中 [**儲存詳細資料**對話方塊](../../dlg/properties/file/save_details/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`FileSave`](../config/file_save) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **總是允許儲存** 核取方塊相對應。 |
| [`DefaultExtension`](default_extension) | 與組態屬性中 [**檔案** 頁面](../../dlg/properties/file/index) 上的 **預設副檔名** 文字方塊相對應。 |
| [`DeleteEmpty`](delete_empty) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **儲存時刪除空檔案** 核取方塊相對應。 |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **刪除行尾空格** 核取方塊相對應。 |
| [`Encoding`](encoding) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **編碼** 下拉清單方塊相對應。 |
| [`InsertReturns`](insert_returns) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **儲存時插入換行字元** 核取方塊相對應。 |
| [`NamedEntity`](named_entity) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **使用具名實體參照** 核取方塊相對應。 |
| [`NameUntitled`](name_untitled) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **自動命名未命名的文件** 核取方塊相對應。 |
| [`NumericEntity`](numeric_entity) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **將 Unicode 儲存為 HTML/XML 字元參照** 核取方塊相對應。 |
| [`PromptRename`](prompt_rename) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **更名時在刪除舊檔前提示** 核取方塊相對應。 |
| [`PromptUnicode`](prompt_unicode) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **當儲存 Unicode 為 ANSI 時提示** 核取方塊相對應。 |
| [`ReturnMethod`](return_method) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **換行字元** 下拉清單方塊相對應。 |
| [`TabsAsSpaces`](tabs_as_spaces) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **將 Tab 儲存為空格** 核取方塊相對應。 |
| [`UnicodeSignature`](unicode_signature) | 與 [**儲存詳細資料** 對話方塊](../../dlg/properties/file/save_details/index) 中的 **加上 Unicode 簽名(BOM)** 核取方塊相對應。 |

## 範例

### \[JavaScript\]

以下範例會在每次儲存檔案時刪除行尾的空格。

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
always_enabled
default_extension
delete_empty
delete_spaces_at_end
encoding
insert_returns
name_untitled
named_entity
numeric_entity
prompt_rename
prompt_unicode
return_method
tabs_as_spaces
unicode_signature
```
