# DeleteFolder Method (Shell Object)

Deletes one or more specified folders and their contents. The specified folder is deleted even if it is not empty.

### \[JavaScript\]

```javascript
shell.DeleteFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.DeleteFolder strFolder
```

## Parameters

`strFolder`

The name of the folder to delete. It can contain wildard characters in the last path component.

## Remarks

The deleted items are not moved to the Recycle Bin. If the deletion fails, an error occurs.

## Examples

### \[JavaScript\]

```javascript
shell.DeleteFolder( "C:\\Test\\folder" );
```

### \[VBScript\]

```vbscript
shell.DeleteFolder "C:\Test\folder"
```

## Version

Supported on EmEditor Professional Version 22.1 or later.
