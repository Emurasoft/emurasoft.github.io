# WrapProp Object

This object has the settings of the [**Wrap** page](../../dlg/properties/wrap/index) of **Configuration Properties**. To get it, use the [`Wrap`](../config/wrap) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`Kinsoku`](kinsoku) | Corresponds to the **Wrap these characters** check box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties. |
| [`KinsokuBegin`](kinsoku_begin) | Corresponds to the **Not allowed at line start** text box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties. |
| [`KinsokuEnd`](kinsoku_end) | Corresponds to the **Not allowed at line end** text box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties. |
| [`WordWrap`](word_wrap) | Corresponds to the **Word wrap** check box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties. |
| [`WordWrapAfterMarks`](word_wrap_after_marks) | Corresponds to the **Enable word wrap after marks** check box in the [**Wrap** page](../../dlg/properties/wrap/index) of Configuration Properties. |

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
