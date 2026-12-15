# URLCharactersNotEnd Property (LinkProp Object)

Corresponds to the **Characters**
**Not Allowed at End** text box in the
[**Link** page](../../dlg/properties/link/index) of Configuration Properties.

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

## Version

Supported on EmEditor Professional Version 7.00 or later.
