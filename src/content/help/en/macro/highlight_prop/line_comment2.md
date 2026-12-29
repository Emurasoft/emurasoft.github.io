# LineComment2 Property (HighlightProp Object)

Specifies the second string that begins a comment until the end of the line. Corresponds to the **Comments** group box - **Line comment** (2) text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.LineComment2;
object.LineComment2 = str;
```

### \[VBScript\]

```vbscript
str = object.LineComment2
object.LineComment2 = str
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.LineComment2 = "#";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
