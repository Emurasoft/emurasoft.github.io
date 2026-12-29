# ShowTooltip Property (LanguageServerProp Object)

Specifies whether a tooltip from the language server appears when the mouse pointer is on a word. Corresponds to the **Show hover tooltip** check box in the [**Language Server** page](../../dlg/properties/language_server/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowTooltip;
object.ShowTooltip = b;
```

### \[VBScript\]

```vbscript
b = object.ShowTooltip
object.ShowTooltip = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.LanguageServer.ShowTooltip = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 23.0 or later.
