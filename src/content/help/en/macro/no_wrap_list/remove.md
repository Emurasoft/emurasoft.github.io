# Remove Method (NoWrapList Collection)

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

The following example adds a word, and removes it.

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Remove( "New York" );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
