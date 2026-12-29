# SpellProp Object

This object has the settings of the [**Spelling** page](../../dlg/properties/spell/index) of **Configuration Properties**. To get it, use the [`Spell`](../config/spell) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`CamelCase`](camelcase) | Specifies whether each part of a name such as "colorList" is checked as a word. |
| [`Comment`](comment) | Specifies whether comments are checked. |
| [`DoubleQuotes`](doublequotes) | Specifies whether strings in double quotation marks are checked. |
| [`Enabled`](enabled) | Specifies whether the spelling is checked while you type. |
| [`Highlight`](highlight) | Specifies whether highlighted words are checked. |
| [`Hyperlink`](hyperlink) | Specifies whether links are checked. |
| [`InTag`](intag) | Specifies whether the text inside tags is checked. |
| [`Quote`](quote) | Specifies whether quoted lines are checked. |
| [`Rest`](rest) | Specifies whether all other text is checked. |
| [`Script`](script) | Specifies whether scripts are checked. |
| [`SingleQuotes`](singlequotes) | Specifies whether strings in single quotation marks are checked. |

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
