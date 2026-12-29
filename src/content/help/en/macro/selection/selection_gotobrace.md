# GoToBrace Method (Selection Object)

Moves the cursor to the corresponding bracket / brace.

### \[JavaScript\]

```javascript
document.selection.GoToBrace( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace [ bExtend ]
```

## Parameters

`bExtend`

Optional. Specifies whether the moved text is collapsed or not. The default
is false and the moved text is collapsed.

## Examples

### \[JavaScript\]

The following example selects the text from the bracket at the cursor to the matching bracket.

```javascript
document.selection.GoToBrace( true );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
