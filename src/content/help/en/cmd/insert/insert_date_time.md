# Date and Time command

## Summary

Inserts the date and time.

## Description

Inserts the current date and time at the cursor position. This commands
inserts the date followed by a space and then by the time. The formats used
for the time and date can be configured in Windows by selecting the **Regional & Language Options** in **Control Panel**, then selecting **Date & Time**.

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
