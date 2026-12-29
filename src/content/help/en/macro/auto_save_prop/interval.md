# Interval Property (AutoSaveProp Object)

Specifies how often documents are saved automatically, in minutes. Corresponds to the **Minutes** text box in the [**Auto Save** page](../../dlg/properties/autosave/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.Interval;
object.Interval = n;
```

### \[VBScript\]

```vbscript
n = object.Interval
object.Interval = n
```

## Parameters

`n`

Specifies the interval in minutes. If 0, the document is saved every 3 seconds.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.AutoSave.Interval = 10;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
