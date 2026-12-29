# URLCharacters Property (LinkProp Object)

Specifies the characters that web and email addresses can contain. Corresponds to the **Recognize these characters** text box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties.

### \[JavaScript\]

```javascript
s = object.URLCharacters;
object.URLCharacters = s;
```

### \[VBScript\]

```vbscript
s = object.URLCharacters
object.URLCharacters = s
```

## Remarks

Only ASCII characters (U+0001 to U+007F) are used; other characters are ignored. The retrieved string also includes the characters of the [URLCharactersNotEnd](url_characters_not_end) property. Setting this property removes a character from URLCharactersNotEnd when the character is no longer in this property, so set this property before URLCharactersNotEnd.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Link.URLCharacters = cfg.Link.URLCharacters + "|";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
