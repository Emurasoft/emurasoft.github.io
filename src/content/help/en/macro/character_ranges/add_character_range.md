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

## Version

Supported on EmEditor Professional Version 22.0 or later.
