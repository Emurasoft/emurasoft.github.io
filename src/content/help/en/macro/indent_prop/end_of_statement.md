# EndOfStatement Property (IndentProp Object)

Corresponds to the **End**
**of Statement** text box in the
[**Tab/Indent** dialog box](../../dlg/properties/general/indent/index).

### \[JavaScript\]

```javascript
s = object.EndOfStatement;
object.EndOfStatement = s;
```

### \[VBScript\]

```vbscript
s = object.EndOfStatement
object.EndOfStatement = s
```

## Remarks

The value depends on the [RegExp](reg_exp) property. If RegExp is `false`, only the first character of the string is used. If RegExp is `true`, the whole string is used as a regular expression, up to 511 characters. Set the RegExp property before you set this property.

## Version

Supported on EmEditor Professional Version 7.00 or later.
