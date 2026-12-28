# confirm Method (Window Object)

Displays a message in a simple dialog box with the OK button and the Cancel
button.

### \[JavaScript\]

```javascript
bAnswer = confirm( strQuestion[, strMessage2] );
```

### \[VBScript\]

```vbscript
bAnswer = confirm( strQuestion[, strMessage2] )
```

## Parameters

`strQuestion`

Specifies a message to be displayed.

`strMessage2`

Optional. Specifies an additional message to be displayed below the first message.

## Return Values

Returns true if the OK button is selected, or false if the Cancel button is
selected.

## Remarks

The dialog box has a **Stop Macro** check box. If the user selects it, the macro stops.

## Examples

### \[JavaScript\]

The following example asks before it clears the document.

```javascript
if( confirm( "Delete all the text?" ) ) {
	document.selection.SelectAll();
	document.selection.Delete();
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later. The `strMessage2` parameter was added in Version 20.2.
