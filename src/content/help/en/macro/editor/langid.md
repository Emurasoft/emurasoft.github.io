# LangID Property (Editor Object)

Retrieves the currently selected language ID. This is one of the [Locale IDs Assigned by Microsoft](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-lcid/a9eac961-e77d-41a6-90a5-ce1a8b0cdb9c).

### \[JavaScript\]

```javascript
nID = editor.LangID;
```

### \[VBScript\]

```vbscript
nID = editor.LangID
```

## Examples

### \[JavaScript\]

The following example displays a message in the language of EmEditor.

```javascript
if( editor.LangID == 1041 ) {
	alert( "完了" );
}
else {
	alert( "Done!" );
}
```

## Version

Supported on EmEditor Professional Version 15.5 or later.
