# Load Method (Config Object)

Reads the saved settings of a configuration, and discards the changes that were not saved.

### \[JavaScript\]

```javascript
object.Load( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Load [ strName ]
```

## Parameters

`strName`

Optional. Specifies the name of the configuration to be loaded. If specified, the name of this object changes to `strName`. If omitted, the name will not be changed.

## Examples

### \[JavaScript\]

The following example reads the saved settings again, and cancels the change that is not saved.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Load();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
