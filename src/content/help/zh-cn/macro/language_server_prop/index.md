# LanguageServerProp 对象

此对象包含配置属性的 [**语言服务器**页面](../../dlg/properties/language_server/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`LanguageServer`](../config/language_server) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Enabled`](enabled) | 与**启用语言服务器协议**复选框相对应，该复选框在配置属性对话框中的[**语言服务器**页面](../../dlg/properties/language_server/index)上。 |
| [`ShowCompletionList`](show_completion_list) | 与**显示完成列表**复选框相对应，该复选框在配置属性对话框中的[**语言服务器**页面](../../dlg/properties/language_server/index)上。 |
| [`ShowTooltip`](show_tooltip) | 与**显示悬停工具提示**复选框相对应，该复选框在配置属性对话框中的[**语言服务器**页面](../../dlg/properties/language_server/index)上。 |
| [`Type`](type) | 与**文档类型**下拉列表框相对应，该列表框在在配置属性对话框中的[**语言服务器**页面](../../dlg/properties/language_server/index)上。 |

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
