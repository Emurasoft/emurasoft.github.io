# FileNewProp 物件

此物件包含 **組態屬性** 中 [**新增檔案詳細資料**對話方塊](../../dlg/properties/file/new_details/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`FileNew`](../config/file_new) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Encoding`](encoding) | 指定新檔案的編碼。 |
| [`InitialFolder`](initial_folder) | 指定儲存新檔案時，「另存新檔」對話方塊所顯示的資料夾。僅當 [`SetInitialFolder`](set_initial_folder) 屬性為 true 時才會使用。 |
| [`ReturnMethod`](return_method) | 指定新檔案的換行字元。 |
| [`SetInitialFolder`](set_initial_folder) | 指定是否在儲存新檔案時，於「另存新檔」對話方塊中顯示 [`InitialFolder`](initial_folder) 屬性的資料夾。 |
| [`TemplateFile`](template_file) | 指定範本檔案，新檔案會以該檔案的文字開始。僅當 [`UseTemplate`](use_template) 屬性為 true 時才會使用。 |
| [`UnicodeSignature`](unicode_signature) | 指定是否在 UTF-8 或 UTF-16 的新檔案中加上 Unicode 簽名 (BOM)。 |
| [`UseTemplate`](use_template) | 指定是否讓新檔案以範本檔案的文字開始。 |

## 範例

### \[JavaScript\]

以下範例會將新檔案的編碼設定為 UTF-8。

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
encoding
initial_folder
return_method
set_initial_folder
template_file
unicode_signature
use_template
```
