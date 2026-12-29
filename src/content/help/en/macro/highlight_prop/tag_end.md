# TagEnd Property (HighlightProp Object)

Specifies the character that ends a tag. Corresponds to the **End tag** text box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.TagEnd;
object.TagEnd = str;
```

### \[VBScript\]

```vbscript
str = object.TagEnd
object.TagEnd = str
```

## Remarks

Only the first character of the string is used.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.TagEnd = ">";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
