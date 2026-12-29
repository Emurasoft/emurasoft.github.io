# ShowCompletionList Property (LanguageServerProp Object)

Specifies whether a list of suggestions from the language server appears while you type. Corresponds to the **Show completion list** check box in the [**Language Server** page](../../dlg/properties/language_server/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.ShowCompletionList;
object.ShowCompletionList = b;
```

### \[VBScript\]

```vbscript
b = object.ShowCompletionList
object.ShowCompletionList = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.LanguageServer.ShowCompletionList = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 23.1 or later.
