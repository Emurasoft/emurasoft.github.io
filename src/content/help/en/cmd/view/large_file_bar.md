# Large File Controller command
## Summary

Shows or hides the large file controller.

## Description

Shows or hides the large file controller. The large file controller is displayed when a large file is opened while the
**Show the Large File Controller when a large file is opened** check box (in the [File page](../../dlg/customize/file/index) of the Customize dialog box) is checked.

If the **Fast View mode** check box is selected, the **Apply**, **<<**, and **>>** buttons open the specified range in [Fast View mode](../../howto/file/file_fast_view). Otherwise, they open the range in the normal mode.

This command is available only in EmEditor Professional.

Use the controller to open only a part of a very large file, or only the lines that contain a string. Choose the options, and click **Apply**.

If you save a document that shows a part of the file, EmEditor keeps the rest of the file. If you save a document that you opened with a filter, EmEditor asks for a new file name, so that the original file is not replaced.

### File size and Opened boxes

Show the size of the file, and the size of the part that is open.

### Stop button

Stops opening the file. The part that EmEditor has read stays open.

### Open entire file, Open first, Open last, and Open middle radio buttons

Select the part of the file to open: the whole file, a part at the beginning, a part at the end, or a part that you specify with **From** and **To**.

### From, To, and Size boxes and sliders

Specify the part of the file to open, in the unit selected in the **Unit** list. EmEditor adjusts the part to the start and the end of a line.

**From (default)** and **To (default)** show the part that EmEditor opens when you do not specify one. You can change it on the [**File** page](../../dlg/customize/file/index) of the **Customize** dialog box.

### Fast View mode check box

Opens the file in Fast View mode when you click **Apply**. The filter and the disk-based mode are not used in Fast View mode, and you cannot edit a document that shows a part of the file in this mode.

### Enable disk-based mode check box

Uses less memory by keeping the text on the disk. Clear this check box to read the text into memory.

### Filter box

Opens only the lines that contain this string. To open all the lines, click **X**. To use the string each time you open a file, click **>**, and select **Save as Default**. **Default** shows this string.

### Match case, Use regular expressions, and Use escape sequence check boxes

Specify how the string in the **Filter** box is matched.

### << and >> buttons

Open the previous or the next part of the file, with the same size.

### Temporary folder available box

Shows the free space on the disk that has the temporary folder.

### Unit list box

Selects the unit of all the sizes: bytes, KB, MB, GB, or TB.

### Save opened portion as button

Saves the part that is open as a new file.

### Customize button

Opens the [**File** page](../../dlg/customize/file/index) of the **Customize** dialog box.

### Min size to use temporary file box

Shows the file size from which EmEditor uses the disk-based mode. You can change it on the [**Advanced** page](../../dlg/customize/advanced/index) of the **Customize** dialog box.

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
