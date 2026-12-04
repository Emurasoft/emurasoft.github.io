# GetEnv Method (Shell Object)

Retrieves an environment variable.

## 

### \[JavaScript\]

```javascript
str = shell.GetEnv( strName );
```

### \[VBScript\]

```vbscript
str = shell.GetEnv( strName )
```

## Parameters

_strName_

The name of the environment variable.

## Examples

### \[JavaScript\]

```javascript
str = shell.GetEnv( "OPENAI_API_KEY" );
```

### \[VBScript\]

```vbscript
str = shell.GetEnv( "OPENAI_API_KEY" )
```

## Return Value

Returns the contents of the specified environment variable.

## Version

Supported on EmEditor Professional Version 24.0 or later.
