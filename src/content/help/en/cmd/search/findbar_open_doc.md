# Search All Documents in the Group (Find Toolbar) command
## Summary

Toggles the Search All Documents in the Group button on the Find toolbar.

## Description

Toggles the Search All Documents in the Group button on the Find toolbar. When this button is on, the **Find Next** and **Find Previous** buttons on the Find toolbar search all documents in the current group. The **In the Selection Only** button is not available while this button is on.

This command works only while the Find toolbar is displayed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search** \> **Find Toolbar** \> **Search All Documents in the Group**
- Toolbar: ![Search All Documents in the Group](../../images/find_open_doc.webp) (Find toolbar)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FINDBAR_OPEN_DOC (4572)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4572);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4572
```
