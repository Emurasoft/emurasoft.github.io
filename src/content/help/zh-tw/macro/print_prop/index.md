# PrintProp 物件

此物件包含 **組態屬性** 中 [**列印**頁面](../../dlg/properties/print/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Print`](../config/print) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | 與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **繪製分隔線** 核取方塊相對應。 |
| [`Footer`](footer) | 與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **頁尾** 文字方塊相對應。 |
| [`Header`](header) | 與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **頁首** 文字方塊相對應。 |
| [`IgnoreColor`](ignore_color) | 與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **忽略顏色和底線** 核取方塊相對應。 |
| [`LineSpace`](line_space) | 與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **行間距** 核取方塊相對應。 |
| [`ShowLineNumbers`](show_line_numbers) | 與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **列印行號** 核取方塊相對應。 |
| [`WrapPage`](wrap_page) | 與組態屬性中 [**列印** 頁面](../../dlg/properties/print/index) 上的 **列印時按頁面換行** 核取方塊相對應。 |

## 範例

### \[JavaScript\]

以下範例會列印行號。

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支援 EmEditor Professional Version 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
draw_separating_lines
footer
header
ignore_color
line_space
show_line_numbers
wrap_page
```
