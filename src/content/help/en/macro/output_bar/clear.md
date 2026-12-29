# Clear Method (OutputBar Object)

Clears the contents of the Output Bar.

### \[JavaScript\]

```javascript
OutputBar.Clear();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
```

## Examples

### \[JavaScript\]

The following example deletes the old contents, and shows a new result.

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
OutputBar.writeln( document.GetLines() + " lines" );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
