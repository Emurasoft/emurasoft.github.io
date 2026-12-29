# QuoteCharacter Property (GeneralProp Object)

Specifies the character that begins a quoted line. The [**Copy in Quotes** command](../../cmd/edit/edit_copy_prefix) also uses it. Corresponds to the **Quote character** text box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.QuoteCharacter;
object.QuoteCharacter = str;
```

### \[VBScript\]

```vbscript
str = object.QuoteCharacter
object.QuoteCharacter = str
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.General.QuoteCharacter = ">";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
