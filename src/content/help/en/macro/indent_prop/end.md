# End Property (IndentProp Object)

Specifies the character that makes a line indented less. Corresponds to the **End indent** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

### \[JavaScript\]

```javascript
s = object.End;
object.End = s;
```

### \[VBScript\]

```vbscript
s = object.End
object.End = s
```

## Remarks

The value depends on the [RegExp](reg_exp) property. If RegExp is `false`, only the first character of the string is used. If RegExp is `true`, the whole string is used as a regular expression, up to 511 characters. Set the RegExp property before you set this property.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Indent.End = "}";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
