# Item Property (Configs Collection)

Retrieves the [`Config` object](../config/index) for the configuration of the specified index.

### \[JavaScript\]

```javascript
cfg = editor.Configs.Item( Index );
```

### \[VBScript\]

```vbscript
Set cfg = editor.Configs.Item( Index )
```

## Parameters

`Index`

Specifies the index of the configuration as a one-based integer. A configuration name cannot be specified.

## Examples

### \[JavaScript\]

```javascript
alert( "Name for the first configuration: " + editor.Configs.Item(1).Name );
```

### \[VBScript\]

```vbscript
alert "Name for the first configuration: " & editor.Configs.Item(1).Name
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
