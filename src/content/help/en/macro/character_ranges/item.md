# Item Property (CharacterRanges Collection)

Retrieves the [`CharacterRange` object](../character_range/index) for the specified index.

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## Parameters

`Index`

Specifies the index of the item as a zero-based integer.

## Examples

### \[JavaScript\]

The following example lists the strings that the fuzzy search treats as other strings in the Output Bar.

```javascript
OutputBar.Visible = true;
ranges = editor.FuzzyOptions.CharacterRanges;
for( i = 0; i < ranges.Count; i++ ) {
	item = ranges.Item( i );
	if( !item.CharRange ) {
		OutputBar.writeln( item.Find + " = " + item.TreatAs );
	}
}
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
