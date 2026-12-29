# ShowTabs Property (MarkProp Object)

Specifies whether tabs have a mark. Corresponds to the **Show tabs** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowTabs;
object.ShowTabs = b;
```

### \[VBScript\]

```vbscript
b = object.ShowTabs
object.ShowTabs = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
