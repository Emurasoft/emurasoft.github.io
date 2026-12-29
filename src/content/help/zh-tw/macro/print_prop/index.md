# PrintProp 物件

此物件包含 **組態屬性** 中 [**列印**頁面](../../dlg/properties/print/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Print`](../config/print) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | 指定是否以線條分隔頁首、頁尾和文字。 |
| [`Footer`](footer) | 指定每個列印頁面底端的文字。 |
| [`Header`](header) | 指定每個列印頁面頂端的文字。 |
| [`IgnoreColor`](ignore_color) | 指定是否在列印文字時不使用顏色和底線。 |
| [`LineSpace`](line_space) | 指定列印時行與行之間的間距，以行高的十分之一為單位。 |
| [`ShowLineNumbers`](show_line_numbers) | 指定是否列印行號。 |
| [`WrapPage`](wrap_page) | 指定是否在列印時依紙張的寬度換行。 |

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
