# Word Property (HighlightItem Object)

Specifies whether the word is highlighted only if it is a whole word. Corresponds to the **Whole word only** check box in the [**Highlight (1)** page](../../dlg/properties/highlight1/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = item.Word;
item.Word = b;
```

### \[VBScript\]

```vbscript
b = item.Word
item.Word = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the first highlighted word of the current configuration.

```javascript
cfg = document.Config;
if( cfg.Highlight.List.Count > 0 ) {
	cfg.Highlight.List.Item( 1 ).Word = true;
	cfg.Save();
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
