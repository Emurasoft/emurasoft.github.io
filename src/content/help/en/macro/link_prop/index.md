# LinkProp Object

This object has the settings of the [**Link** page](../../dlg/properties/link/index) of **Configuration Properties**. To get it, use the [`Link`](../config/link) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | Corresponds to the **URIs and mail addresses can include full-width Unicode characters** check box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties. |
| [`DoubleClickOnly`](double_click_only) | Corresponds to the **Enable double-clicking only** check box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties. |
| [`KanaURL`](kana_url) | Corresponds to the **URIs and mail addresses can include half-width Unicode characters** check box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties. |
| [`URLCharacters`](url_characters) | Corresponds to the **Recognize these characters** text box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties. |
| [`URLCharactersNotEnd`](url_characters_not_end) | Corresponds to the **Characters not allowed at end** text box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties. |

## Examples

### \[JavaScript\]

The following example makes a double-click necessary to open a link.

```javascript
cfg = document.Config;
cfg.Link.DoubleClickOnly = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
dbc_har_url
double_click_only
kana_url
url_characters
url_characters_not_end
```
