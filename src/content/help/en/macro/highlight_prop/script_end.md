# ScriptEnd Property (HighlightProp Object)

Specifies the string that ends a script in a document. Corresponds to the **Script** group box - **End** text box in the [**Highlight (2)** page](../../dlg/properties/highlight2/index) of Configuration Properties.

### \[JavaScript\]

```javascript
str = object.ScriptEnd;
object.ScriptEnd = str;
```

### \[VBScript\]

```vbscript
str = object.ScriptEnd
object.ScriptEnd = str
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Highlight.ScriptEnd = "%>";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
