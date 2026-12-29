# LineOpen Method (Selection Object)

Inserts an empty line between two lines.

### \[JavaScript\]

```javascript
document.selection.LineOpen( [ bAbove ] );
```

### \[VBScript\]

```vbscript
document.selection.LineOpen [ bAbove ]
```

## Parameters

`bAbove`

Optional. If true is specified, inserts a new line at the start of the
current line. If false is specified, inserts a new line at the end of the current
line. The default is false.

## Examples

### \[JavaScript\]

The following example inserts an empty line above the current line.

```javascript
document.selection.LineOpen( true );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
