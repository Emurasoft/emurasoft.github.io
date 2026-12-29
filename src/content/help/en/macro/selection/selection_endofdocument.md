# EndOfDocument Method (Selection Object)

Moves the cursor to the end of the document.

### \[JavaScript\]

```javascript
document.selection.EndOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfDocument [ bExtend ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

## Examples

### \[JavaScript\]

The following example adds a line at the end of the document.

```javascript
document.selection.EndOfDocument();
document.writeln( "The end" );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
