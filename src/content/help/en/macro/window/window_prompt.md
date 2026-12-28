# prompt Method (Window Object)

Displays a dialog box to enter a string.

### \[JavaScript\]

```javascript
strAnswer = prompt( strMessage, strDefault[, flags] );
```

### \[VBScript\]

```vbscript
strAnswer = prompt( strMessage, strDefault[, flags] )
```

## Parameters

`strMessage`

Specifies a message to be displayed.

`strDefault`

Specifies a default string to be displayed in the text box.

`flags`

Optional. Specifies one of the following values. If omitted, 0 is specified.

|     |     |
| --- | --- |
| 0 | Displays a single-line text box. |
| eePromptMultiline | Displays a multiline text box. |

## Return Values

Returns the string the user entered in the text box if the OK button is
selected, or an empty string if the Cancel button is selected.

## Examples

### \[JavaScript\]

The following example asks for a line number, and moves the cursor to the line.

```javascript
str = prompt( "Line number", "1" );
if( str != "" ) {
	document.selection.SetActivePoint( eePosLogical, 1, parseInt( str, 10 ) );
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later. The `flags` parameter was added in Version 20.3.
