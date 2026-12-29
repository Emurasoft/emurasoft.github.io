# Remove Method (HighlightList Collection)

Removes a word from the list.

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## Parameters

`Index`

Specifies the index of the item as a one-based integer, or the name of the item as a string (not case-sensitive).

## Examples

### \[JavaScript\]

The following example removes a word.

```javascript
cfg = document.Config;
cfg.Highlight.List.Remove( "TODO" );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
