# FileExists Method (Shell Object)

Returns true if a specified file exists; false if it does not.

## 

### \[JavaScript\]

```javascript
b = shell.FileExists( strFile );
```

### \[VBScript\]

```vbscript
b = shell.FileExists( strFile )
```

## Parameters

_strFile_

The name of the file whose existance is to be determined.

## Examples

### \[JavaScript\]

```javascript
b = shell.FileExists( "C:\\\\Test\\\\file.txt" );
```

### \[VBScript\]

```vbscript
b = shell.FileExists( "C:\\Test\\file.txt" )
```

## Version

Supported on EmEditor Professional Version 22.1 or later.
