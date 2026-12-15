# Sort IPv6 Addresses Descending command

## Summary

Sorts IPv6 addresses in the current column in descending order.

## Description

Sorts IPv6 addresses in the current column, in descending order. An IPv6 address must be in the canonical text representation recommended by RFC 5952. Enabling **IPv6 addresses** in the **Active String** list box in the [**Link** page](../../dlg/properties/link/index) of Configuration Properties allows you to distinguish text recognized as IPv6 addresses. If more than one line is selected, only the selected lines are sorted; otherwise, the entire document is sorted. In a CSV, TSV, or DSV mode, the current column (or the selected columns) is the key; in Normal mode, whole lines are compared. This command is not available in a read-only document or while lines are hidden, for example by a filter.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **Sort** \> **Sort IPv6 Addresses Descending**
- [All Commands](../tools/all_commands): **Sort** \> **Sort IPv6 Addresses Descending**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SORT_IPV6_D (4037)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4037);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4037
```
