# alert Method (Window Object)

Displays a message in a simple dialog box with the OK button.

### \[JavaScript\]

```javascript
alert( strMessage[, strMessage2] );
```

### \[VBScript\]

```vbscript
alert strMessage[, strMessage2]
```

## Parameters

`strMessage`

Specifies a message to be displayed.

`strMessage2`

Optional. Specifies an additional message to be displayed below the first message.

## Remarks

The dialog box has a **Stop Macro** check box. If the user selects it, the macro stops.

## Examples

### \[JavaScript\]

The following example displays the number of the lines.

```javascript
alert( document.GetLines() + " lines" );
```

## Version

Supported on EmEditor Professional Version 4.00 or later. The `strMessage2` parameter was added in Version 20.2.
