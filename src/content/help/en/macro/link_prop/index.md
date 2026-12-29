# LinkProp Object

This object has the settings of the [**Link** page](../../dlg/properties/link/index) of **Configuration Properties**. To get it, use the [`Link`](../config/link) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`DBCharURL`](dbc_har_url) | Specifies whether web and email addresses can contain full-width characters. |
| [`DoubleClickOnly`](double_click_only) | Specifies whether a single click does not open links and other active strings. |
| [`KanaURL`](kana_url) | Specifies whether web and email addresses can contain half-width characters that are not ASCII, such as half-width katakana. |
| [`URLCharacters`](url_characters) | Specifies the characters that web and email addresses can contain. |
| [`URLCharactersNotEnd`](url_characters_not_end) | Specifies the characters that a web or email address cannot end with. |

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
