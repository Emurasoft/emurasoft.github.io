# Save Method (Config Object)

Saves the changes of the configuration.

### \[JavaScript\]

```javascript
object.Save( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Save [ strName ]
```

## Parameters

`strName`

Optional. Specifies the name of the configuration to be saved. If omitted, the name will not be changed.

## Remarks

If you do not call this method, the changes are lost when the macro ends. Keep the object in a variable, such as `cfg = document.Config;`, because `document.Config` reads the saved settings each time.

## Examples

### \[JavaScript\]

The following example shows the tabs in the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
