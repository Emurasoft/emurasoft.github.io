# ScriptBegin Property (HighlightProp Object)

Specifies the string that begins a script in a document. Corresponds to the **Script** group box - **Begin** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.ScriptBegin;
object.ScriptBegin = str;
```

### \[VBScript\]

```vbscript
str = object.ScriptBegin
object.ScriptBegin = str
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.ScriptBegin = "<%";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
