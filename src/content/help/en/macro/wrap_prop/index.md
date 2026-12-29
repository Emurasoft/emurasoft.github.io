# WrapProp Object

This object has the settings of the [**Wrap** page](../../dlg/properties/wrap/index) of **Configuration Properties**. To get it, use the [`Wrap`](../config/wrap) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Kinsoku`](kinsoku) | Specifies whether the characters of the [`KinsokuBegin`](kinsoku_begin) and [`KinsokuEnd`](kinsoku_end) properties are kept away from the start and the end of lines. |
| [`KinsokuBegin`](kinsoku_begin) | Specifies the characters that a wrapped line cannot start with. |
| [`KinsokuEnd`](kinsoku_end) | Specifies the characters that a wrapped line cannot end with. |
| [`WordWrap`](word_wrap) | Specifies whether lines wrap between words, so that no word is divided. |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | Specifies whether a line can also wrap after punctuation marks. |

## Examples

### \[JavaScript\]

The following example does not divide words at the end of a line.

```javascript
cfg = document.Config;
cfg.Wrap.WordWrap = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
kinsoku
kinsoku_begin
kinsoku_end
word_wrap
word_wrap_after_marks
```
