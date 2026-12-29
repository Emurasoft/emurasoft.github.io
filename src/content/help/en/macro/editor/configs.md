# Configs Property (Editor Object)

Retrieves the [`Configs` Collection](../configs/index).

### \[JavaScript\]

```javascript
cfgs = editor.Configs;
```

### \[VBScript\]

```vbscript
Set cfgs = editor.Configs
```

## Examples

### \[JavaScript\]

The following example lists the names of all configurations in the Output Bar.

```javascript
OutputBar.Visible = true;
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	OutputBar.writeln( cfgs.Item( i ).Name );
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
