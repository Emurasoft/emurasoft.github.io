# GeneralProp Object

This object has the settings of the [**General** page](../../dlg/properties/general/index) of **Configuration Properties**. To get it, use the [`General`](../config/general) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | Corresponds to the **Allow inserting control characters** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`LineColumnMode`](line_column_mode) | Corresponds to the **Display line and column numbers as** drop-down list box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | Corresponds to the **Show zero-based line/column numbers** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`MarginNormal`](margin_normal) | Corresponds to the **Normal line margin** text box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`MarginQuote`](margin_quote) | Corresponds to the **Quoted line margin** text box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`NoSpaceEdge`](no_space_edge) | Corresponds to the **No space at the left edge of the window** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`OpenIME`](open_ime) | Corresponds to the **Run input method editor** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`PasteAnsi`](paste_ansi) | Corresponds to the **Always paste as the system default encoding** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | Corresponds to the **Preserve newline characters on the clipboard** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`QuoteCharacter`](quote_character) | Corresponds to the **Quote character** text box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`ShowLineNumbers`](show_line_numbers) | Corresponds to the **Show line numbers** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`ShowPage`](show_page) | Corresponds to the **Show page numbers** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`ShowRuler`](show_ruler) | Corresponds to the **Show ruler** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`VirtualSpace`](virtual_space) | Corresponds to the **Enable virtual space** check box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |
| [`WrapMode`](wrap_mode) | Corresponds to the **Wrap by** drop-down list box in the [**General** page](../../dlg/properties/general/index) of Configuration Properties. |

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
