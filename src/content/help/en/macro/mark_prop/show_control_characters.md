# ShowControlCharacters Property (MarkProp Object)

Specifies whether control characters are shown. Corresponds to the **Show control characters** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowControlCharacters;
object.ShowControlCharacters = b;
```

### \[VBScript\]

```vbscript
b = object.ShowControlCharacters
object.ShowControlCharacters = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowControlCharacters = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
