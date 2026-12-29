# WrapProp 物件

此物件包含 **組態屬性** 中 [**換行**頁面](../../dlg/properties/wrap/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Wrap`](../config/wrap) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Kinsoku`](kinsoku) | 指定是否避免讓 [`KinsokuBegin`](kinsoku_begin) 和 [`KinsokuEnd`](kinsoku_end) 屬性的字元出現在行首和行尾。 |
| [`KinsokuBegin`](kinsoku_begin) | 指定不能出現在換行後行首的字元。 |
| [`KinsokuEnd`](kinsoku_end) | 指定不能出現在換行處行尾的字元。 |
| [`WordWrap`](word_wrap) | 指定是否在單字之間換行，以免拆開單字。 |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | 指定是否也能在標點符號之後換行。 |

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
