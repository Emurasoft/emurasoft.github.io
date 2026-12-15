# Large File Controller command
## Summary

Shows or hides the large file controller.

## Description

Shows or hides the large file controller. The large file controller is displayed when a large file is opened while the
**Show the Large File Controller when a large file is opened** check box (in the [File page](../../dlg/customize/file/index) of the Customize dialog box) is checked.

If the **Fast View mode** check box is selected, the **Apply**, **<<**, and **>>** buttons open the specified range in [Fast View mode](../../howto/file/file_fast_view). Otherwise, they open the range in the normal mode.

This command is available only in EmEditor Professional.

## How to Run

- Default Menu: **View** \> **Large File Controller**
- [All Commands](../tools/all_commands): **View** >
**Large File Controller**
- Toolbar: ![Large File Controller](../../images/large_file_bar.webp)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_LARGE_FILE_BAR (4449)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4449);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4449
```
