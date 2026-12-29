# Percent Property (FuzzyOptions Object)

Sets or retrieves how similar a match must be, as a percentage from 50 to 100.

### \[JavaScript\]

```javascript
n = obj.Percent;
obj.Percent = n;
```

### \[VBScript\]

```vbscript
n = obj.Percent
obj.Percent = n
```

## Notes

The value must be from 50 to 100. The default value is 75.

## Examples

### \[JavaScript\]

The following example finds only strings that are very similar.

```javascript
fz = editor.FuzzyOptions;
fz.Percent = 90;
fz.Save();
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
