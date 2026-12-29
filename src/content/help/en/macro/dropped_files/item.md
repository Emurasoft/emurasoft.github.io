# Item Property (DroppedFiles Collection)

Retrieves the file name of the dropped file of the specified index.

### \[JavaScript\]

```javascript
str = DroppedFiles.Item( Index );
```

### \[VBScript\]

```vbscript
str = DroppedFiles.Item( Index )
```

## Parameters

`Index`

Specifies the index of the dropped file as a one-based integer.

## Examples

### \[JavaScript\]

The following example opens the dropped files that have the .txt extension. Run it at the File dropped event.

```javascript
for( i = 1; i <= DroppedFiles.Count; i++ ) {
	strFile = DroppedFiles.Item( i );
	if( /\.txt$/i.test( strFile ) ) {
		editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
	}
}
```

## Version

Supported on EmEditor Professional Version 8.00 or later.
