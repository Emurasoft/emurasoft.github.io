# Type Property (LanguageServerProp Object)

Specifies which language server EmEditor uses. Corresponds to the **Document Type** drop-down list box in the [**Language Server** page](../../dlg/properties/language_server/index) of Configuration Properties.

### \[JavaScript\]

```javascript
type = object.Type;
object.Type = type;
```

### \[VBScript\]

```vbscript
type = object.Type
object.Type = type
```

## Notes

The Type property should be one of the following values.

|     |     |
| --- | --- |
| eeTypeCSS | CSS |
| eeTypeCpp | C++ |
| eeTypeHTML | HTML |
| eeTypeJS | JavaScript |
| eeTypeJSON | JSON |
| eeTypePerl | Perl |
| eeTypePython | Python |

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.LanguageServer.Type = eeTypeJS;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 23.0 or later.
