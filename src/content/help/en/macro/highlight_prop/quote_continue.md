# QuoteContinue Property (HighlightProp Object)

Specifies whether a string in quotation marks can continue on the next line. Corresponds to the **Strings enclosed in quotation marks** group box - **Continue to the next line** check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.QuoteContinue;
object.QuoteContinue = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteContinue
object.QuoteContinue = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.QuoteContinue = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
