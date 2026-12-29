# CommentEnd Property (HighlightProp Object)

Specifies the string that ends a comment of one or more lines. Corresponds to the **Comments** group box - **End** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.CommentEnd;
object.CommentEnd = str;
```

### \[VBScript\]

```vbscript
str = object.CommentEnd
object.CommentEnd = str
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.CommentEnd = "*/";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
