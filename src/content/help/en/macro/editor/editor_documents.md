# Documents Property (Editor Object)

Retrieves the [Documents Collection](../documents/index) for the currently opened documents.

### \[JavaScript\]

```javascript
docs = editor.Documents;
```

### \[VBScript\]

```vbscript
Set docs = editor.Documents
```

## Examples

### \[JavaScript\]

The following example displays the names of all the documents in the group.

```javascript
str = "";
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	str += docs.Item( i ).Name + "\r\n";
}
alert( str );
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
