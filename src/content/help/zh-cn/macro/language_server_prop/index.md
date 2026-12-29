# LanguageServerProp 对象

此对象包含配置属性的 [**语言服务器**页面](../../dlg/properties/language_server/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`LanguageServer`](../config/language_server) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Enabled`](enabled) | 指定是否使用语言服务器。 |
| [`ShowCompletionList`](show_completion_list) | 指定是否在输入时显示来自语言服务器的建议列表。 |
| [`ShowTooltip`](show_tooltip) | 指定是否在鼠标指针位于单词上时，显示来自语言服务器的工具提示。 |
| [`Type`](type) | 指定 EmEditor 使用哪个语言服务器。 |

## 示例

### \[JavaScript\]

下面的示例关闭语言服务器。

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## 版本

支持 EmEditor Professional 版 23.0 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
enabled
show_tooltip
show_completion_list
type
```
