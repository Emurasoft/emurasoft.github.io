# SpecialSyntax Property (HighlightProp Object)

Specifies the special syntax, such as HTML or Markdown. Corresponds to the **Special syntax** drop-down list box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.SpecialSyntax;
object.SpecialSyntax = n;
```

### \[VBScript\]

```vbscript
n = object.SpecialSyntax
object.SpecialSyntax = n
```

## Remarks

The value is one of the following. A value outside this range raises an error.

|     |     |
| --- | --- |
| 0 | (None) |
| 1 | HTML |
| 2 | HTML-embedded |
| 3 | Markdown |

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.SpecialSyntax = 0;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
