# AutoCompleteBrackets Property (HighlightProp Object)

Specifies whether the closing bracket or quotation mark is inserted when you type the opening one. Corresponds to the **Auto-complete brackets/quotation marks** check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.AutoCompleteBrackets;
object.AutoCompleteBrackets = b;
```

### \[VBScript\]

```vbscript
b = object.AutoCompleteBrackets
object.AutoCompleteBrackets = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.AutoCompleteBrackets = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
