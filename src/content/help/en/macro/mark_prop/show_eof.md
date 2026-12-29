# ShowEOF Property (MarkProp Object)

Specifies whether the end of the document has a mark. Corresponds to the **Show end of file** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowEOF;
object.ShowEOF = b;
```

### \[VBScript\]

```vbscript
b = object.ShowEOF
object.ShowEOF = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowEOF = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
