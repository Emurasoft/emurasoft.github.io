# Check Spelling in All command

## Summary

Turns spell checking in all parts of the document on or off.

## Description

Turns spell checking in all of the parts (quoted lines, strings, comments, script, tags, highlighted text, hyperlinks and unspecified text) on or off for the current configuration. Misspelled words will be underlined in red. This command is available when the [**Check Spelling** command](spell_toggle) is on.

## How to Run

- Default Menu: **Edit** \> **Spelling** \> **Check Spelling in** \> **All**
- [All Commands](../tools/all_commands): **Edit** \> **Spelling** \> **Check Spelling in** \> **All**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SPELL_ALL (4522)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4522);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4522
```
