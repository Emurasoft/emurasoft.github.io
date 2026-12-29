# WrapProp 物件

此物件包含 **組態屬性** 中 [**換行**頁面](../../dlg/properties/wrap/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Wrap`](../config/wrap) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Kinsoku`](kinsoku) | 與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **按指定字元換行** 核取方塊相對應。 |
| [`KinsokuBegin`](kinsoku_begin) | 與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **行首處不允許** 文字方塊相對應。 |
| [`KinsokuEnd`](kinsoku_end) | 與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **行尾處不允許** 文字方塊相對應。 |
| [`WordWrap`](word_wrap) | 與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **自動換行** 核取方塊相對應。 |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | 與組態屬性中 [**換行** 頁面](../../dlg/properties/wrap/index) 上的 **允許符號後自動換行** 核取方塊相對應。 |

## 範例

### \[JavaScript\]

以下範例會設定為不在行尾拆開單字。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
kinsoku
kinsoku_begin
kinsoku_end
word_wrap
word_wrap_after_marks
```
