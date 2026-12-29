# LanguageServerProp Object

This object has the settings of the [**Language Server** page](../../dlg/properties/language_server/index) of **Configuration Properties**. To get it, use the [`LanguageServer`](../config/language_server) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Enabled`](enabled) | Specifies whether EmEditor uses a language server. |
| [`ShowCompletionList`](show_completion_list) | Specifies whether a list of suggestions from the language server appears while you type. |
| [`ShowTooltip`](show_tooltip) | Specifies whether a tooltip from the language server appears when the mouse pointer is on a word. |
| [`Type`](type) | Specifies which language server EmEditor uses. |

## Examples

### \[JavaScript\]

The following example turns off the language server.

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 23.0 or later.

```{toctree}
:hidden:
:maxdepth: 1
enabled
show_tooltip
show_completion_list
type
```
