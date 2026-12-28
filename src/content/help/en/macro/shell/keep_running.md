# KeepRunning Property (Shell Object)

Retrieves or sets the flag to keep running the macro while using V8.

### \[JavaScript\]

```javascript
b = shell.KeepRunning;
shell.KeepRunning = b;
```

### \[VBScript\]

```vbscript
b = shell.KeepRunning
shell.KeepRunning = b
```

## Remarks

A V8 macro normally ends after its last line, even if an asynchronous function, such as `fetch` or `setTimeout`, is not finished. Set this property to true before you call such a function, and set it to false when the work is finished. If the property stays true, the macro does not end until you select [**Stop**](../../cmd/macros/macro_stop) on the **Macros** menu.

This property has no effect on JScript and VBScript macros.

## Examples

### \[JavaScript\]

The following example waits for one second, and then inserts text.

```javascript
#language = "V8"
shell.KeepRunning = true;
setTimeout( function() {
	document.write( "Hello!" );
	shell.KeepRunning = false;
}, 1000 );
```

## Version

Supported on EmEditor Professional Version 23.1 or later.
