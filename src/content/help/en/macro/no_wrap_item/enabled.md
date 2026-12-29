# Enabled Property (NoWrapItem Object)

Specifies whether the word is kept in one line.

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## Examples

### \[JavaScript\]

The following example adds a word, and turns it off later.

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Item( "New York" ).Enabled = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
