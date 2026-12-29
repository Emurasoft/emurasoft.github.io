# EscapeCharacter Property (HighlightProp Object)

Specifies the character that makes a quotation mark inside a string a normal character. Corresponds to the **Strings enclosed in quotation marks** group box - **Escape character** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.EscapeCharacter;
object.EscapeCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.EscapeCharacter
object.EscapeCharacter = str
```

## Remarks

Only the first character of the string is used.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.EscapeCharacter = "\\";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
