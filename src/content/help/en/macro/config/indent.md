# Indent Property (Config Object)

Retrieves the [IndentProp object](../indent_prop/index).

### \[JavaScript\]

```javascript
obj = object.Indent;
```

### \[VBScript\]

```vbscript
Set obj = object.Indent
```

## Examples

### \[JavaScript\]

The following example uses four spaces instead of a tab.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
