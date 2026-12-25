# AI-Assisted Writing command

## Summary

Enables or disables AI-assisted writing.

## Description

Enables or disables AI-assisted writing for the current configuration. This is the same setting as the **Enable AI-assisted writing** check box on the [**AI Assist** page](../../dlg/properties/ai_assist/index) of configuration properties.

When AI-assisted writing is enabled, EmEditor shows a suggestion at the cursor after you type at the end of a line. Use these keys while a suggestion is displayed:

| Key | Action |
| --- | --- |
| Tab or End | Accepts the whole suggestion. |
| Right Arrow | Accepts the next character. |
| Ctrl+Right Arrow | Accepts the next word. |
| Ctrl+Space | Requests a different suggestion. |
| Esc | Dismisses the suggestion. |

If no suggestion is displayed, Ctrl+Space requests one, wherever the cursor is in the line.

This command is available only when the **Enable AI** check box is set and a provider and a model are specified on the [**AI Options** page](../../dlg/customize/ai/index) of the **Customize** dialog box.

This command is available only in EmEditor Professional.

## How to Run

- Default Menu: **AI** \> **AI-Assisted Writing**
- [All Commands](../tools/all_commands): **AI** \> **AI-Assisted Writing**
- Toolbar: The first button on the AI toolbar
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_AI_ASSISTED_WRITING (23288)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23288);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23288
```
