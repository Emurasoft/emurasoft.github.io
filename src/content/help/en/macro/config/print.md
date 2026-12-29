# Print Property (Config Object)

Retrieves the [PrintProp object](../print_prop/index).

### \[JavaScript\]

```javascript
obj = object.Print;
```

### \[VBScript\]

```vbscript
Set obj = object.Print
```

## Examples

### \[JavaScript\]

The following example prints the line numbers.

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
