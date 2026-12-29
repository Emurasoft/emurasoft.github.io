# QuoteDouble Property (HighlightProp Object)

Specifies whether strings in double quotation marks are highlighted. Corresponds to the **Strings enclosed in quotation marks** group box - **Double quotation marks** \["..."\] check box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.QuoteDouble;
object.QuoteDouble = b;
```

### \[VBScript\]

```vbscript
b = object.QuoteDouble
object.QuoteDouble = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.QuoteDouble = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
