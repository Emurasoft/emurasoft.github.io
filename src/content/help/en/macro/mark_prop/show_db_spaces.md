# ShowDBSpaces Property (MarkProp Object)

Specifies whether full-width spaces have a mark. Corresponds to the **Show wide spaces** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowDBSpaces;
object.ShowDBSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.ShowDBSpaces
object.ShowDBSpaces = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowDBSpaces = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
