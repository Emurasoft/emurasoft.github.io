# Clear Method (CharacterRanges Collection)

Removes all items in the collection.

### \[JavaScript\]

```javascript
list.Clear();
```

### \[VBScript\]

```vbscript
list.Clear
```

## Examples

### \[JavaScript\]

The following example removes all the items, and adds only one.

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.Clear();
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
