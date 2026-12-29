# FontProp 物件

此物件包含 **組態屬性** 中 [**自訂字型**對話方塊](../../dlg/properties/font/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Font`](../config/font) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`DisplayList`](display_list) | 檢索用於顯示的 [FontList 集合](../font_list/index)。 |
| [`PrintList`](print_list) | 檢索用於列印的 [FontList 集合](../font_list/index)。 |
| [`SameFontPrint`](same_font_print) | 與自訂字型對話方塊中的 [**採用顯示字型作為印表機字型** 核取方塊](../../dlg/properties/font/index) 相對應。 |
| [`UsePrinterFont`](use_printer_font) | 與自訂字型對話方塊中的 [**在下面的清單中包含預設印表機字型** 核取方塊](../../dlg/properties/font/index) 相對應。 |

## 範例

### \[JavaScript\]

以下範例會變更標準字型的大小。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
display_list
print_list
same_font_print
use_printer_font
```
