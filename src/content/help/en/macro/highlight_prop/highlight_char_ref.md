# HighlightCharRef Property (HighlightProp Object)

Specifies whether HTML character references, such as \&copy;, are active strings. Corresponds to the **HTML character reference** item of the **Active String** list box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties. This property does not affect universal character names (UCN).

### \[JavaScript\]

```javascript
b = object.HighlightCharRef;
object.HighlightCharRef = b;
```

### \[VBScript\]

```vbscript
b = object.HighlightCharRef
object.HighlightCharRef = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.HighlightCharRef = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 11.00 or later.
