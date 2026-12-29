# InsertSpaces Property (IndentProp Object)

Specifies whether the Tab key inserts spaces instead of a tab. Corresponds to the **Insert spaces for tabs** check box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

### \[JavaScript\]

```javascript
b = object.InsertSpaces;
object.InsertSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.InsertSpaces
object.InsertSpaces = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
