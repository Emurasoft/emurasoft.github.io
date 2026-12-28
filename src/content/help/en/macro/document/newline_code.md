# NewlineCode Property (Document Object)

Retrieves the current newline character code of the document.

### \[JavaScript\]

```javascript
nNewlineCode = document.NewlineCode;
```

### \[VBScript\]

```vbscript
nNewlineCode = document.NewlineCode
```

## Parameters

`nNewlineCode`

Returns one of the following values.

|     |     |
| --- | --- |
| eeCrAndLf | CR+LF |
| eeCrOnly | CR only |
| eeLfOnly | LF only |
| eeNewlineMixed | Mixed |

## Examples

### \[JavaScript\]

The following example displays a message if the document contains different newline characters.

```javascript
if( document.NewlineCode == eeNewlineMixed ) {
	alert( "Different newline characters" );
}
```

## Version

Supported on EmEditor Professional Version 17.6 or later.
