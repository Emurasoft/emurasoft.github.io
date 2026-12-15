# Item Property (Documents Collection)

Retrieves the document object for the document of the specified index.

### \[JavaScript\]

```javascript
doc = editor.Documents.Item( Index );
```

### \[VBScript\]

```vbscript
Set doc = editor.Documents.Item( Index )
```

## Parameters

`Index`

Specifies the index of the document as a one-based integer.

## Examples

### \[JavaScript\]

```javascript
alert( "Full Name for the first document: " + editor.Documents.Item(1).FullName );
```

### \[VBScript\]

```vbscript
alert "Full Name for the first document: " & editor.Documents.Item(1).FullName
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
