# NotepadDiary Property (FileProp Object)

Specifies whether the date and time are added at the end each time you open a file that starts with .LOG. Corresponds to the **Notepad-compatible diary** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.NotepadDiary;
object.NotepadDiary = b;
```

### \[VBScript\]

```vbscript
b = object.NotepadDiary
object.NotepadDiary = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.NotepadDiary = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
