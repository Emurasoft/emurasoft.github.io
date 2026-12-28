# Stderr Method (Editor Object)

Writes a string to standard error.

### \[JavaScript\]

```javascript
editor.Stderr( str );
```

### \[VBScript\]

```vbscript
editor.Stderr str
```

## Parameters

`str`

Specifies a string to write to standard error.

## Examples

### \[JavaScript\]

The following example writes a message to standard error. This is useful when a batch file runs the macro.

```javascript
editor.Stderr( "The file is empty.\r\n" );
```

## Version

Supported on EmEditor Professional Version 22.5 or later.
