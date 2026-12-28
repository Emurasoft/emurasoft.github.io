# FuzzyOptions Property (Editor Object)

Retrieves the [`FuzzyOptions` Object](../fuzzy_options/index).

### \[JavaScript\]

```javascript
fo = editor.FuzzyOptions;
```

### \[VBScript\]

```vbscript
Set fo = editor.FuzzyOptions
```

## Examples

### \[JavaScript\]

The following example changes the fuzzy matching options of EmEditor to allow only 1 different character, and searches for "aple".

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
document.selection.StartOfDocument();
document.selection.Find( "aple", eeFindNext, eeExFindFuzzy );
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
