# QuoteMarks Property (DisplayProp Object)

Specifies the characters that begin a quoted line, such as > in an email. Corresponds to the **Quote marks** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties.

### \[JavaScript\]

```javascript
s = object.QuoteMarks;
object.QuoteMarks = s;
```

### \[VBScript\]

```vbscript
s = object.QuoteMarks
object.QuoteMarks = s
```

## Remarks

The string can be up to 39 characters.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Display.QuoteMarks = ">|";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
