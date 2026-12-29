# Reset Method (Config Object)

Returns all the settings of the configuration to the default values.

### \[JavaScript\]

```javascript
object.Reset( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Reset [ strName ]
```

## Parameters

`strName`

Optional. Specifies the name of the default configuration to be reset. If omitted, the default configuration of the current name will be used. An error occurs if the name is not one of default configurations.

## Remarks

This method resets the settings of this object only. To apply the settings, call the [Save](save) method.

## Examples

### \[JavaScript\]

The following example resets the current configuration after a question.

```javascript
cfg = document.Config;
if( confirm( "Reset the configuration " + cfg.Name + "?" ) ) {
	cfg.Reset();
	cfg.Save();
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
