# MarginQuote Property (GeneralProp Object)

Specifies the length at which quoted lines wrap, in bytes. It is used only if the [`WrapMode`](wrap_mode) property is eeWrapByChar. Corresponds to the **Quoted line margin** text box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.MarginQuote;
object.MarginQuote = n;
```

### \[VBScript\]

```vbscript
n = object.MarginQuote
object.MarginQuote = n
```

## Parameters

`n`

Specifies the margin, from 10 to 32767. An error occurs if the value is outside this range.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.MarginQuote = 78;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
