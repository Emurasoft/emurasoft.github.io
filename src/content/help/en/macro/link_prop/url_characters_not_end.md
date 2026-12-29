# URLCharactersNotEnd Property (LinkProp Object)

Specifies the characters that a web or email address cannot end with. Corresponds to the **Characters not allowed at end** text box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties.

### \[JavaScript\]

```javascript
s = object.URLCharactersNotEnd;
object.URLCharactersNotEnd = s;
```

### \[VBScript\]

```vbscript
s = object.URLCharactersNotEnd
object.URLCharactersNotEnd = s
```

## Remarks

Only ASCII characters (U+0001 to U+007F) are used; other characters are ignored. The characters specified in this property are also added to the [URLCharacters](url_characters) property.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Link.URLCharactersNotEnd = ".,;:!?";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
