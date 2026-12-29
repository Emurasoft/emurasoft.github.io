# AddCharacterRange Method (CharacterRanges Collection)

Adds a range of characters that the fuzzy search treats as another string.

### \[JavaScript\]

```javascript
list.AddCharacterRange( nMin, nMax, sProperties, sTreatAs );
```

### \[VBScript\]

```vbscript
list.AddCharacterRange nMin, nMax, sProperties, sTreatAs
```

## Parameters

`nMin`

Specifies the minimum character of a range. The value must be from 0 to 0x10FFFF, or -1 if only `sProperties` is used. An error occurs if `nMin` is greater than `nMax`.

`nMax`

Specifies the maximum character of a range. The value must be from 0 to 0x10FFFF, or -1 if only `sProperties` is used.

`sProperties`

Specifies a string representing Unicode Script and/or Unicode General Category properties.

`sTreatAs`

Specifies the string to substitute for the specified range. If an empty string is specified, the specified range will be ignored.

## Examples

### \[JavaScript\]

The following example makes the fuzzy search ignore the hyphens and dashes from U+2010 to U+2015.

```javascript
fz = editor.FuzzyOptions;
ranges = fz.CharacterRanges;
ranges.AddCharacterRange( 0x2010, 0x2015, "", "" );
fz.CharacterRanges = ranges;
fz.Save();
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
