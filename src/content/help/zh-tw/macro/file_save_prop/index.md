# FileSaveProp 物件

此物件包含 **組態屬性** 中 [**儲存詳細資料**對話方塊](../../dlg/properties/file/save_details/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`FileSave`](../config/file_save) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AlwaysEnabled`](always_enabled) | 指定是否在文件未變更時也能使用「儲存」命令。 |
| [`DefaultExtension`](default_extension) | 指定在「另存新檔」對話方塊中未輸入副檔名時，EmEditor 要加上的副檔名。 |
| [`DeleteEmpty`](delete_empty) | 指定是否在儲存空的文件時刪除檔案。 |
| [`DeleteSpacesAtEnd`](delete_spaces_at_end) | 指定是否在每次儲存檔案時刪除行尾的空格。 |
| [`Encoding`](encoding) | 指定儲存檔案時的編碼。 |
| [`InsertReturns`](insert_returns) | 指定是否在儲存檔案時，於自動換行的位置插入換行字元。 |
| [`NamedEntity`](named_entity) | 指定是否將編碼中沒有的字元儲存為 HTML 名稱，例如 \&copy;。 |
| [`NameUntitled`](name_untitled) | 指定是否將未命名文件的第一行作為檔案名稱。 |
| [`NumericEntity`](numeric_entity) | 指定是否將編碼中沒有的字元儲存為數字，例如 \&\#10070;。 |
| [`PromptRename`](prompt_rename) | 指定是否在重新命名檔案時，於刪除舊檔案之前顯示訊息。 |
| [`PromptUnicode`](prompt_unicode) | 指定是否在文件包含編碼中沒有的字元時顯示訊息。 |
| [`ReturnMethod`](return_method) | 指定儲存檔案時的換行字元。 |
| [`TabsAsSpaces`](tabs_as_spaces) | 指定是否在儲存檔案時將 Tab 變更為空格。 |
| [`UnicodeSignature`](unicode_signature) | 指定是否在以 UTF-8 或 UTF-16 儲存檔案時加上 Unicode 簽名 (BOM)。 |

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
