# Add Method (NoWrapList Collection)

Adds a word that is not divided at the end of a line.

### \[JavaScript\]

```javascript
list.Add( sName, bEnabled );
```

### \[VBScript\]

```vbscript
list.Add sName, bEnabled
```

## Parameters

`sName`

Specifies the name of the item to add.

`bEnabled`

Specifies whether the item is enabled.

## Notes

If an item with the same name (not case-sensitive) already exists, the method changes whether that item is enabled instead of adding an item.

## Examples

### \[JavaScript\]

The following example adds a word that is not divided at the end of a line.

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
