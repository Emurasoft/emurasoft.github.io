# ScriptFullName Property (Window Object)

Retrieves the complete path and file name of the currently running macro file.

### \[JavaScript\]

```javascript
str = ScriptFullName;
```

### \[VBScript\]

```vbscript
str = ScriptFullName
```

## Examples

### \[JavaScript\]

The following example displays the folder of the macro that is running.

```javascript
str = ScriptFullName;
alert( str.substr( 0, str.lastIndexOf( "\\" ) ) );
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
