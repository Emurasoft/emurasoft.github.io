# ExecuteCommandByID Method (Editor Object)

Executes the command identified by an integer indicating the Command ID.

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID( nID );
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID nID
```

## Parameters

`nID`

Specifies an integer indicating the Command ID to execute. See the
**[Command Reference](../../cmd/index)** for the list of available
commands. Not all commands may be available or supported.

[List of Command IDs](../../plugin/cmdid/list) contains the IDs of all commands.

## Examples

### \[JavaScript\]

The following example splits the lines at the width of the window. The ID of this command is 4379.

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4379 );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
