# CommentBegin Property (HighlightProp Object)

Specifies the string that begins a comment of one or more lines. Corresponds to the **Comments** group box - **Begin** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.CommentBegin;
object.CommentBegin = str;
```

### \[VBScript\]

```vbscript
str = object.CommentBegin
object.CommentBegin = str
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.CommentBegin = "/*";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
