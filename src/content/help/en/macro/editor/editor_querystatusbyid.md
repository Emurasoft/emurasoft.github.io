# QueryStatusByID Method (Editor Object)

Retrieves the current status of the specified command, whether it is enabled
and checked.

### \[JavaScript\]

```javascript
nStatus = editor.QueryStatusByID( nID );
```

### \[VBScript\]

```vbscript
nStatus = editor.QueryStatusByID( nID )
```

## Parameters

`nID`

Specifies an integer indicating the Command ID to query. See the
**[Command Reference](../../cmd/index)** for the list of available
commands. Not all commands may be available or supported.

## Return Values

Returns a combination of the following values.

|     |     |
| --- | --- |
| eeStatusEnabled | The command is enabled. |
| eeStatusLatched | The command is checked. |

## Examples

### \[JavaScript\]

The following example turns off the wrapping of lines if it is on. The ID of the No Wrap command is 4208.

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
