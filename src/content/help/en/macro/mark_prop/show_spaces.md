# ShowSpaces Property (MarkProp Object)

Specifies whether spaces have a mark. Corresponds to the **Show spaces** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowSpaces;
object.ShowSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.ShowSpaces
object.ShowSpaces = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
