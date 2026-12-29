# MaxEditDistance Property (FuzzyOptions Object)

Sets or retrieves the largest number of different characters that a match can have, from 1 to 5.

### \[JavaScript\]

```javascript
n = obj.MaxEditDistance;
obj.MaxEditDistance = n;
```

### \[VBScript\]

```vbscript
n = obj.MaxEditDistance
obj.MaxEditDistance = n
```

## Notes

The value must be from 1 to 5. The default value is 2.

## Examples

### \[JavaScript\]

The following example allows only one different character.

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
