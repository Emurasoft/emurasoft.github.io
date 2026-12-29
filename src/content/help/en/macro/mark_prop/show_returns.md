# ShowReturns Property (MarkProp Object)

Specifies whether newline characters have a mark. Corresponds to the **Show newline characters** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowReturns;
object.ShowReturns = b;
```

### \[VBScript\]

```vbscript
b = object.ShowReturns
object.ShowReturns = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Mark.ShowReturns = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
