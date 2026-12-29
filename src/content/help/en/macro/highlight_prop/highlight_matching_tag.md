# HighlightMatchingTag Property (HighlightProp Object)

Specifies whether the matching tag is highlighted when the cursor is in a tag of an XML or XHTML document. Corresponds to the **Highlight matching tag** check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.HighlightMatchingTag;
object.HighlightMatchingTag = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightMatchingTag
object.HighlightMatchingTag = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.HighlightMatchingTag = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 13.0.4 or later.
