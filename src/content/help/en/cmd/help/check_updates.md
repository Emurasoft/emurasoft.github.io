# Check for Updates command

## Summary

Checks for new versions of EmEditor by connecting to the Emurasoft server.

## Description

Checks for available new versions of EmEditor by connecting to the Emurasoft server. An Internet connection is required for this operation. After EmEditor has finished checking for updates, you
will be prompted to begin updates if they are available.

The Update Checker for EmEditor (MSI) is retired after March 31, 2027 (UTC). After that date, this command is unavailable.

This command is not available in the Microsoft Store version. In the portable version, or if the update feature was not installed, an error message is displayed.

## How to Run

- Default Menu: **Help** \> **Check for Updates**
- [All Commands](../tools/all_commands): **Help** >
**Check for Updates**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_CHECK_UPDATES (4481)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4481);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4481
```
