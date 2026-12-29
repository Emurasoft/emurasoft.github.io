# WrapProp 对象

此对象包含配置属性的 [**单词断行**页面](../../dlg/properties/wrap/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Wrap`](../config/wrap) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Kinsoku`](kinsoku) | 与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **按指定符号做单词断行** 复选框相对应。 |
| [`KinsokuBegin`](kinsoku_begin) | 与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **行首不允许的符号** 文本框相对应。 |
| [`KinsokuEnd`](kinsoku_end) | 与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **行末不允许的符号** 文本框相对应。 |
| [`WordWrap`](word_wrap) | 与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **启用单词断行** 复选框相对应。 |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | 与配置属性中 [**换行** 页面](../../dlg/properties/wrap/index) 上的 **启用符号后的单词断行** 复选框相对应。 |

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
