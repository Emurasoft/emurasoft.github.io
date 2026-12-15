# Fast View command

## Summary

Toggles between the normal mode and Fast View mode for very large files.

## Description

Reopens the current document in Fast View mode, or in the normal mode if the document is already in Fast View mode. Fast View mode opens a very large file almost instantly without loading the whole file into memory, and allows you to view, search, and edit the file. See [To Open and Edit Very Large Files in Fast View Mode](../../howto/file/file_fast_view) for details.

Files of the **Minimum file size to enable Fast View mode** or larger on the [**Fast View** page](../../dlg/customize/fast_view/index) of the **Customize** dialog box are opened in Fast View mode automatically.

If the document has unsaved changes when switching to Fast View mode, EmEditor asks whether to discard the changes. If the document has unsaved edits when switching back to the normal mode, EmEditor asks whether to save them. This command is not available for untitled documents, while the file is being read, for documents opened with an open filter or a byte range, or if the encoding is not supported in Fast View mode.

## How to Run

- Default Menu: **Edit** \> **Fast View**
- [All Commands](../tools/all_commands): **Edit** \> **Advanced** \> **Fast View**
- Toolbar: ![Fast View](../../images/fast_view.webp)
- Status Bar: Double-click on **FAST**
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_FAST_VIEW (23289)
```

## Macros

### \[JavaScript\]

```javascript
document.FastView = true;
or
document.FastView = false;
```

### \[VBScript\]

```vbscript
document.FastView = True
or
document.FastView = False
```
