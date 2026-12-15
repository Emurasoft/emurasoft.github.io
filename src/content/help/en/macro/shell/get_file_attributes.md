# GetFileAttributes Method (Shell Object)

Returns the attributes of a specified file or folder.

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( strFile );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( strFile )
```

## Parameters

`strFile`

The full path and name of a file or folder to retrieve the attributes.

## Examples

### \[JavaScript\]

```javascript
nAttr = shell.GetFileAttributes( "C:\\Test\\file.txt" );
```

### \[VBScript\]

```vbscript
nAttr = shell.GetFileAttributes( "C:\Test\file.txt" )
```

## Return Value

Returns a combination of the following values.

|     |     |
| --- | --- |
| Value | Description |
| 1 | Read-only |
| 2 | Hidden |
| 4 | System |
| 16 | Directory |
| 32 | Archive |
| 128 | Normal (no other attributes are set) |
| 256 | Temporary |
| 512 | Sparse file |
| 1024 | Reparse point |
| 2048 | Compressed |
| 4096 | Offline |
| 8192 | Not content indexed |
| 16384 | Encrypted |

If the file or folder does not exist, an error occurs.

## Version

Supported on EmEditor Professional Version 22.1 or later.
