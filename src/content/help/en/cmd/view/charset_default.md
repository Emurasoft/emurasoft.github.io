# Normal Font command
## Summary

Displays text in a normal font.

## Description

Selects the Normal font from the font category. The fonts in each font
category can be set on the [**Customize Font** dialog box](../../dlg/properties/font/index).
Changing the font category will not change the encoding to use to open a
file. If you want to change the encoding and reload the file, select the
[**Reload with Encoding** (multiple menu) command](../file/file_reload_defined).

## How to Run

- Default Menu: **View** \> **Font Category** > **Normal**
- [All Commands](../tools/all_commands): **View** \> **Font** >
**Font Category** \> **Normal**
- Toolbar: ![Normal Font](../../images/fontpopup.webp)
(on the arrow) > **Font Category** \> **Normal**
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_CHARSET_DEFAULT (8704)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(8704);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 8704
```
