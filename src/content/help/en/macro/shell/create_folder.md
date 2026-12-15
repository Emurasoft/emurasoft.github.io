# CreateFolder Method (Shell Object)

Creates a folder.

### \[JavaScript\]

```javascript
shell.CreateFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.CreateFolder strFolder
```

## Parameters

`strFolder`

Specifies a folder to create.

## Remarks

Only the last folder of the path is created; its parent folder must exist. If the folder already exists, an error occurs.

## Examples

### \[JavaScript\]

```javascript
shell.CreateFolder( "C:\\Test" );
```

### \[VBScript\]

```vbscript
shell.CreateFolder "C:\Test"
```

## Version

Supported on EmEditor Professional Version 22.1 or later.
