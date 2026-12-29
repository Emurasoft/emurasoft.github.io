# Enabled Property (CharacterRange Object)

Specifies whether the fuzzy search uses this item.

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

The following example turns off the last item of the fuzzy options, and keeps it in the list.

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
if( ranges.Count > 0 ) {
	ranges.Item( ranges.Count - 1 ).Enabled = false;
	fz.CharacterRanges = ranges;
	fz.Save();
}
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
