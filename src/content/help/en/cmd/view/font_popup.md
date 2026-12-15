# Font command

## Summary

Shows a pop-up menu to select a font.

## Description

This command displays a popup menu, which includes the
[**Recent Font** (multiple menu) command](mru_font1), the
[**Increase Font Size**](increase_font_size), [**Decrease Font Size**](decrease_font_size),
[**Reset Font Size**](reset_font_size), and [**Set Current Font Size as Default**](set_default_font_size) commands, the
**Font Category** sub menu, the [**Font** command](font), and the [**Use DirectWrite** command](use_directwrite).

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **View** \> **Font** >
**Font (Pop-up Menu)**
- Toolbar: ![Font command](../../images/fontpopup.webp) (on
the arrow)
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FONT_POPUP (4282)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4282);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4282
```
