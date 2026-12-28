# close Method (Window Object)

Runs the [**Close** command](../../cmd/file/app_exit).

### \[JavaScript\]

```javascript
close();
```

### \[VBScript\]

```vbscript
close
```

## Remarks

This method closes the current document. If it is the last document, **Do not close the last document when selecting the Close command** on the [**Window** page](../../dlg/customize/window/index) decides whether the window closes too.

To close all documents and EmEditor, run the [**Close All** command](../../cmd/file/exit_all) with `editor.ExecuteCommandByID( 4119 );`.

An error occurs if the Window object is not the EmEditor window.

## Version

Supported on EmEditor Professional Version 4.00 or later.
