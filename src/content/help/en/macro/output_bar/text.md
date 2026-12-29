# Text Property (OutputBar Object)

Retrieves the entire text in the Output Bar.

### \[JavaScript\]

```javascript
str = OutputBar.Text;
```

### \[VBScript\]

```vbscript
str = OutputBar.Text
```

## Remarks

If the Output Bar has not been created yet, an error occurs.

## Examples

### \[JavaScript\]

The following example copies the contents of the Output Bar to a new document.

```javascript
str = OutputBar.Text;
editor.NewFile();
document.write( str );
```

## Version

Supported on EmEditor Professional Version 20.5 or later.
