# Highlight Property (Config Object)

Retrieves the [HighlightProp object](../highlight_prop/index).

### \[JavaScript\]

```javascript
obj = object.Highlight;
```

### \[VBScript\]

```vbscript
Set obj = object.Highlight
```

## Examples

### \[JavaScript\]

The following example adds a word to highlight.

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
