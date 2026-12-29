# RightSide Property (HighlightItem Object)

Specifies whether the highlight continues from the word to the end of the line. Corresponds to the **Highlight right side** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = item.RightSide;
item.RightSide = b;
```

### \[VBScript\]

```vbscript
b = item.RightSide
item.RightSide = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first highlighted word of the current configuration.

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).RightSide = true;
	cfg.Save();
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
