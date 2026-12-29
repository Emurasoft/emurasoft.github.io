# Version Property (Editor Object)

Retrieves the string indicating the current version of EmEditor.

### \[JavaScript\]

```javascript
strVersion = editor.Version;
```

### \[VBScript\]

```vbscript
strVersion = editor.Version
```

## Remarks

The value is a string, such as "26.5.3". To compare it with a number, use `parseInt( editor.Version, 10 )`.

## Examples

### \[JavaScript\]

The following example displays a message if the version of EmEditor is older than 26.

```javascript
if( parseInt( editor.Version, 10 ) < 26 ) {
	alert( "Please update EmEditor." );
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
