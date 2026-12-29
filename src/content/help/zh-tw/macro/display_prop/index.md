# DisplayProp 物件

此物件包含 **組態屬性** 中 [**顯示**頁面](../../dlg/properties/display/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Display`](../config/display) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CharacterSpace`](character_space) | 與組態屬性中的 [**顯示** 頁面](../../dlg/properties/display/index) 上的 **字元間距** 文字方塊相對應。 |
| [`ColorList`](color_list) | 為顏色清單檢索 [`DisplayList` 集合](../display_list/index)。 |
| [`LineSpace`](line_space) | 與組態屬性中的 [**顯示** 頁面](../../dlg/properties/display/index) 上的 **行距** 文字方塊相對應。 |
| [`QuoteMarks`](quote_marks) | 與組態屬性中的 [**顯示** 頁面](../../dlg/properties/display/index) 上的 **引用標記** 文字方塊相對應。 |
| [`SearchColors`](search_colors) | 與組態屬性中的 [**顯示** 頁面](../../dlg/properties/display/index) 上的 **搜尋顏色** 文字方塊相對應。 |
| [`SearchList`](search_list) | 為搜尋顏色清單檢索 [`DisplayList` 集合](../display_list/index)。 |

## 範例

### \[JavaScript\]

以下範例會變更行距。

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 4;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
character_space
color_list
line_space
quote_marks
search_colors
search_list
```
