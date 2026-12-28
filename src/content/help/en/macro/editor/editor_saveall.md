# SaveAll Method (Editor Object)

Saves all currently open files.

### \[JavaScript\]

```javascript
editor.SaveAll();
```

### \[VBScript\]

```vbscript
editor.SaveAll
```

## Examples

### \[JavaScript\]

The following example replaces a string in all the documents of the group, and saves all the documents.

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceOpenDoc );
editor.SaveAll();
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
