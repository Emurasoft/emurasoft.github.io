# WrapProp 对象

此对象包含配置属性的 [**单词断行**页面](../../dlg/properties/wrap/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Wrap`](../config/wrap) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Kinsoku`](kinsoku) | 指定是否避免 [`KinsokuBegin`](kinsoku_begin) 属性的字符出现在行首，以及 [`KinsokuEnd`](kinsoku_end) 属性的字符出现在行末。 |
| [`KinsokuBegin`](kinsoku_begin) | 指定自动换行后不能出现在行首的字符。 |
| [`KinsokuEnd`](kinsoku_end) | 指定自动换行后不能出现在行末的字符。 |
| [`WordWrap`](word_wrap) | 指定是否在单词之间换行，以避免断开单词。 |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | 指定是否也可以在标点符号之后换行。 |

## 示例

### \[JavaScript\]

下面的示例不在行末断开单词。

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
kinsoku
kinsoku_begin
kinsoku_end
word_wrap
word_wrap_after_marks
```
