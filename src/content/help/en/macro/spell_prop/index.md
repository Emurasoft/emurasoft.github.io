# SpellProp Object

This object has the settings of the [**Spelling** page](../../dlg/properties/spell/index) of **Configuration Properties**. To get it, use the [`Spell`](../config/spell) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`CamelCase`](camelcase) | Corresponds to the **Support camel case** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`Comment`](comment) | Corresponds to the **Comments** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`DoubleQuotes`](doublequotes) | Corresponds to the **Strings enclosed in double quotation marks** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`Enabled`](enabled) | Corresponds to the **Check spelling** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`Highlight`](highlight) | Corresponds to the **Highlighted text** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`Hyperlink`](hyperlink) | Corresponds to the **Hyperlinks** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`InTag`](intag) | Corresponds to the **Tags** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`Quote`](quote) | Corresponds to the **Quoted lines** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`Rest`](rest) | Corresponds to the **Unspecified text** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`Script`](script) | Corresponds to the **Script** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |
| [`SingleQuotes`](singlequotes) | Corresponds to the **Strings enclosed in single quotation marks** check box in the [**Spelling** page](../../dlg/properties/spell/index) of Configuration Properties. |

## Examples

### \[JavaScript\]

The following example checks the spelling only in comments.

```javascript
cfg = document.Config;
cfg.Spell.Enabled = true;
cfg.Spell.Comment = true;
cfg.Spell.Rest = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 10.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
camelcase
comment
doublequotes
enabled
highlight
hyperlink
intag
quote
rest
script
singlequotes
```
