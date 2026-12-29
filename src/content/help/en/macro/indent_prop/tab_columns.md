# TabColumns Property (IndentProp Object)

Specifies the width of a tab, in characters. Corresponds to the **Tab columns** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

### \[JavaScript\]

```javascript
n = object.TabColumns;
object.TabColumns = n;
```

### \[VBScript\]

```vbscript
n = object.TabColumns
object.TabColumns = n
```

## Remarks

The value can be from 1 to 255. A value outside this range raises an error.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
