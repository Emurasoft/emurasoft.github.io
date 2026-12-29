# RightAll Property (HighlightItem Object)

Specifies whether the highlight continues from the word to the right edge of the window. Corresponds to the **Highlight right all** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = item.RightAll;
item.RightAll = b;
```

### \[VBScript\]

```vbscript
b = item.RightAll
item.RightAll = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first highlighted word of the current configuration.

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).RightAll = true;
	cfg.Save();
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
