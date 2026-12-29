# Enabled Property (HighlightProp Object)

Specifies whether the words of the [`List`](list) property are highlighted. Corresponds to the **Enable keyword highlight** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
