# ShowUserDefinedGuides Property (MarkProp Object)

Specifies whether the vertical lines that you defined are shown. Corresponds to the **Show user-defined guides** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowUserDefinedGuides;
object.ShowUserDefinedGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowUserDefinedGuides
object.ShowUserDefinedGuides = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowUserDefinedGuides = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 14.2.0 or later.
