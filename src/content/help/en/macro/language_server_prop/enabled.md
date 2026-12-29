# Enabled Property (LanguageServerProp Object)

Specifies whether EmEditor uses a language server. Corresponds to the **Enable Language Server Protocol** check box in the [**Language Server** page](../../dlg/properties/language_server/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.Enabled;
object.Enabled = b;
```

### \[VBScript\]

```vbscript
b = object.Enabled
object.Enabled = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 23.0 or later.
