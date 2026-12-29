# FileNewProp 物件

此物件包含 **組態屬性** 中 [**新增檔案詳細資料**對話方塊](../../dlg/properties/file/new_details/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`FileNew`](../config/file_new) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Encoding`](encoding) | 與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **編碼** 下拉清單方塊相對應。 |
| [`InitialFolder`](initial_folder) | 與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **初始資料夾** 文字方塊相對應。 |
| [`ReturnMethod`](return_method) | 與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **換行字元** 下拉清單方塊相對應。 |
| [`SetInitialFolder`](set_initial_folder) | 與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **設定初始資料夾** 核取方塊相對應。 |
| [`TemplateFile`](template_file) | 與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **範本檔案** 文字方塊相對應。 |
| [`UnicodeSignature`](unicode_signature) | 與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **加上 Unicode 簽名(BOM)** 核取方塊相對應。 |
| [`UseTemplate`](use_template) | 與 [**新增檔案詳細資料** 對話方塊](../../dlg/properties/file/new_details/index) 中的 **使用範本** 核取方塊相對應。 |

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
