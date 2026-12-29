# GeneralProp Object

This object has the settings of the [**General** page](../../dlg/properties/general/index) of **Configuration Properties**. To get it, use the [`General`](../config/general) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | Specifies whether you can type a control character with Ctrl and a letter, if the keys are not a shortcut key. |
| [`LineColumnMode`](line_column_mode) | Specifies how the lines and columns are counted when their numbers are shown. |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | Specifies whether the line and column numbers on the screen start from 0. The numbers in macros do not change. |
| [`MarginNormal`](margin_normal) | Specifies the length at which lines wrap, in bytes. It is used only if the [`WrapMode`](wrap_mode) property is eeWrapByChar. |
| [`MarginQuote`](margin_quote) | Specifies the length at which quoted lines wrap, in bytes. It is used only if the [`WrapMode`](wrap_mode) property is eeWrapByChar. |
| [`NoSpaceEdge`](no_space_edge) | Specifies whether the text starts right at the left edge of the window if line numbers are not shown. |
| [`OpenIME`](open_ime) | Specifies whether the input method editor (IME) is on when you start EmEditor. |
| [`PasteAnsi`](paste_ansi) | Specifies whether text is always pasted in the default encoding of the system instead of Unicode. |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | Specifies whether the newline characters stay the same when you copy and paste text. |
| [`QuoteCharacter`](quote_character) | Specifies the character that begins a quoted line. The [**Copy in Quotes** command](../../cmd/edit/edit_copy_prefix) also uses it. |
| [`ShowLineNumbers`](show_line_numbers) | Specifies whether line numbers are shown at the left. |
| [`ShowPage`](show_page) | Specifies whether the end of each printed page and the page number are shown. |
| [`ShowRuler`](show_ruler) | Specifies whether the ruler is shown at the top. |
| [`VirtualSpace`](virtual_space) | Specifies whether the cursor can move beyond the end of a line. |
| [`WrapMode`](wrap_mode) | Specifies whether and where long lines wrap. |

## Examples

### \[JavaScript\]

The following example shows the ruler and the line numbers.

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
allow_control_character
line_column_mode
line_numbers_zero_base
margin_normal
margin_quote
no_space_edge
open_ime
paste_ansi
preserve_returns_clipboard
quote_character
show_line_numbers
show_page
show_ruler
virtual_space
wrap_mode
```
