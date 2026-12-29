# ShowIndentGuides Property (MarkProp Object)

Specifies whether vertical lines show the indents. Corresponds to the **Show indent guides** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowIndentGuides;
object.ShowIndentGuides = b;
```

### \[VBScript\]

```vbscript
b = object.ShowIndentGuides
object.ShowIndentGuides = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowIndentGuides = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 8.00 or later.
