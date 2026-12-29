# DisplayProp 物件

此物件包含 **組態屬性** 中 [**顯示**頁面](../../dlg/properties/display/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Display`](../config/display) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CharacterSpace`](character_space) | 指定字元之間的間距，以像素為單位。 |
| [`ColorList`](color_list) | 為顏色清單檢索 [`DisplayList` 集合](../display_list/index)。 |
| [`LineSpace`](line_space) | 指定行與行之間的間距，以行高的十分之一為單位。 |
| [`QuoteMarks`](quote_marks) | 指定引用行開頭的字元，例如電子郵件中的 >。 |
| [`SearchColors`](search_colors) | 指定要以不同顏色醒目提示最近搜尋過的幾個字串。 |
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
