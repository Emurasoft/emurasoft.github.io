# Time and Date command

## Summary

Inserts the date and time.

## Description

Inserts the current time and date at the cursor position. This command
inserts the time followed by a space and then by the date. The formats used for the time and date can be set on the [**Format** page](../../dlg/customize/format/index) of the [**Customize** dialog box](../../dlg/customize/index). If the **Use system format** check box is checked there, the formats specified in Windows are used.

## How to Run

- Default Menu: **Insert** \> **Time and Date**
- [All Commands](../tools/all_commands): **Insert** \> **Time and Date**
- Toolbar: ![Time and Date](../../images/insert_date.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_INSERT_DATE (4137)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateTimeDate);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateTimeDate
```
