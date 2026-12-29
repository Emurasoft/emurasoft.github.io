# CharacterRanges Property (FuzzyOptions Object)

Retrieves or sets the [`CharacterRanges` collection](../character_ranges/index).

### \[JavaScript\]

```javascript
ranges = obj.CharacterRanges;
obj.CharacterRanges = ranges;
```

### \[VBScript\]

```vbscript
Set ranges = obj.CharacterRanges
obj.CharacterRanges = ranges
```

## Notes

The value to set must be a [`CharacterRanges` collection](../character_ranges/index). Otherwise, an error occurs.

This property returns a copy of the collection. After you change the collection, assign it to this property again, and call the [`Save` method](save).

## Version

Supported on EmEditor Professional Version 22.0 or later.
