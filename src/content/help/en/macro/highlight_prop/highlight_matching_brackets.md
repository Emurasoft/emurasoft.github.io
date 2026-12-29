# HighlightMatchingBrackets Property (HighlightProp Object)

Specifies whether the matching bracket is highlighted when the cursor is at a bracket. Corresponds to the **Highlight matching brackets** check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.HighlightMatchingBrackets;
object.HighlightMatchingBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingBrackets
object.HighlightMatchingBrackets = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingBrackets = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
