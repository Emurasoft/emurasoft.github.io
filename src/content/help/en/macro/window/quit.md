# Quit Method (Window Object)

Terminates the macro execution.

### \[JavaScript\]

```javascript
Quit();
```

### \[VBScript\]

```vbscript
Quit
```

## Examples

### \[JavaScript\]

The following example ends the macro if nothing is selected.

```javascript
if( document.selection.IsEmpty ) {
	Quit();
}
alert( document.selection.Text );
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
