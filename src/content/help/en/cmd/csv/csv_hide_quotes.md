# Hide Quotes Temporarily command

## Summary

Temporarily shows the current CSV document without quotation marks or escape characters.

## Description

Toggles whether the current CSV document is temporarily shown without quotation marks or escape characters.

## How to Run

- Default Menu: **CSV** \> **Hide Quotes Temporarily**
- [All Commands](../tools/all_commands): **CSV** \> **Hide Quotes Temporarily**
- Toolbar: ![Hide Quotes Temporarily](../../images/csv_hide_quotes.webp)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_CSV_HIDE_QUOTES (4067)
```

## Macros

### \[JavaScript\]

```javascript
document.HideQuotes = !document.HideQuotes;
```

### \[VBScript\]

```vbscript
document.HideQuotes = Not document.HideQuotes
```
