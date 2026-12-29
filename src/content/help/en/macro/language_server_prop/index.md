# LanguageServerProp Object

This object has the settings of the [**Language Server** page](../../dlg/properties/language_server/index) of **Configuration Properties**. To get it, use the [`LanguageServer`](../config/language_server) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Enabled`](enabled) | Corresponds to the **Enable Language Server Protocol** check box in the [**Language Server** page](../../dlg/properties/language_server/index) of Configuration Properties. |
| [`ShowCompletionList`](show_completion_list) | Corresponds to the **Show completion list** check box in the [**Language Server** page](../../dlg/properties/language_server/index) of Configuration Properties. |
| [`ShowTooltip`](show_tooltip) | Corresponds to the **Show hover tooltip** check box in the [**Language Server** page](../../dlg/properties/language_server/index) of Configuration Properties. |
| [`Type`](type) | Corresponds to the **Document Type** drop-down list box in the [**Language Server** page](../../dlg/properties/language_server/index) of Configuration Properties. |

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
