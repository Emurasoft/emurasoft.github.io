# SpecialSyntax 屬性 (HighlightProp 物件)

指定特殊語法，例如 HTML 或 Markdown。與組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **特殊語法** 下拉清單方塊相對應。

### \[JavaScript\]

```javascript
n = object.SpecialSyntax;
object.SpecialSyntax = n;
```

### \[VBScript\]

```vbscript
n = object.SpecialSyntax
object.SpecialSyntax = n
```

## 備註

值為下列值之一。如果值超出此範圍，會出現錯誤。

|     |     |
| --- | --- |
| 0 | (無) |
| 1 | HTML |
| 2 | HTML嵌入 |
| 3 | Markdown |

## 範例

### \[JavaScript\]

以下範例會變更目前組態的這項設定，並儲存該組態。

```javascript
cfg = document.Config;
cfg.Highlight.SpecialSyntax = 0;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。
