# LanguageServer Property (Config Object)

Retrieves the [LanguageServerProp object](../language_server_prop/index).

### \[JavaScript\]

```javascript
obj = object.LanguageServer;
```

### \[VBScript\]

```vbscript
Set obj = object.LanguageServer
```

## Examples

### \[JavaScript\]

The following example turns off the language server.

```javascript
cfg = document.Config;
cfg.LanguageServer.Enabled = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 23.0 or later.
