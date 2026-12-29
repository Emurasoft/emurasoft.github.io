# Case Property (HighlightItem Object)

Specifies whether the word is highlighted only if the case matches. Corresponds to the **Match case** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = item.Case;
item.Case = b;
```

### \[VBScript\]

```vbscript
b = item.Case
item.Case = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first highlighted word of the current configuration.

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Case = true;
	cfg.Save();
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
