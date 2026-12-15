# Date and Time command

## Summary

Inserts the date and time.

## Description

Inserts the current date and time at the cursor position. This command
inserts the date followed by a space and then by the time. The formats used for the time and date can be set on the [**Format** page](../../dlg/customize/format/index) of the [**Customize** dialog box](../../dlg/customize/index). If the **Use system format** check box is checked there, the formats specified in Windows are used.

## How to Run

- Default Menu: **Insert** \> **Date and Time**
- [All Commands](../tools/all_commands): **Insert** \> **Date and Time**
- Toolbar: ![Date and Time](../../images/insert_date.webp)
- Status Bar: None
- Default Keyboard Shortcut: SHIFT+F5
- Default Keyboard Shortcut (Mac): ⇧F5

## Plug-in Command ID

```
EEID_INSERT_DATE_TIME (4138)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateDateTime);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateDateTime
```
