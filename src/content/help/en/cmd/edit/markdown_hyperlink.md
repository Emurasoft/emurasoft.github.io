# Hyperlink command

## Summary

Inserts a hyperlink.

## Description

Displays the [**Select Location** dialog box](../../dlg/select_location/index), and inserts a hyperlink to the specified location. If text is selected, the selected text becomes the link text.

In an HTML document, this command inserts HTML tags instead of Markdown syntax. This command is not available when the document is read-only.

## How to Run

- Default Menu: **Edit** \> **Markdown/HTML** \> **Hyperlink**
- [All Commands](../tools/all_commands): **Edit** \> **Markdown/HTML** \> **Hyperlink**
- Toolbar: ![Hyperlink button](../../images/hyperlink.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_MARKDOWN_HYPERLINK (23271)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23271);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23271
```
