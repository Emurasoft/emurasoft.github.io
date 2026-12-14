# Switch Starting Point and Ending Point command

## Summary

Switches the start and end points of the selection.

## Description

Moves the cursor to the opposite end of the selection (i.e., if the cursor is currently at the beginning of the selection, this command moves it to the end, and vice versa.)

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Selection Mode**
\> **Switch Starting Point and Ending Point**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: Shift + F8
- Default Keyboard Shortcut (Mac): ⇧F8

## Plug-in Command ID

```
EEID_SWITCH_START_END_SELECT (3850)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3850);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3850
```
