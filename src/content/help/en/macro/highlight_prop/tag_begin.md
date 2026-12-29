# TagBegin Property (HighlightProp Object)

Specifies the character that begins a tag. Corresponds to the **Begin tag** text box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.TagBegin;
object.TagBegin = str;
```

### \[VBScript\]

```vbscript
str = object.TagBegin
object.TagBegin = str
```

## Remarks

Only the first character of the string is used.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.TagBegin = "<";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
