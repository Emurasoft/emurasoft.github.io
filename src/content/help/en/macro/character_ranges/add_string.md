# AddString Method (CharacterRanges Collection)

Adds a string that the fuzzy search treats as another string.

### \[JavaScript\]

```javascript
list.AddString( sFind, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddString sFind, sTreatAs
```

## Parameters

`sFind`

Specifies a string to search for. This string cannot be empty.

`sTreatAs`

Specifies the string to substitute for the search string. If an empty string is specified, the search string will be ignored.

## Examples

### \[JavaScript\]

The following example makes the fuzzy search treat "&" and "and" as the same.

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddString( "&", "and" );
fz.CharacterRanges = ranges;
fz.Save();
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
