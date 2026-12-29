# StartOfDocument Method (Selection Object)

Moves the cursor to the start of the document.

### \[JavaScript\]

```javascript
document.selection.StartOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.StartOfDocument [ bExtend ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

## Examples

### \[JavaScript\]

The following example inserts a line at the beginning of the document.

```javascript
document.selection.StartOfDocument();
document.writeln( "Title" );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
