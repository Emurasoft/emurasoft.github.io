# GeneralProp 对象

此对象包含配置属性的 [**常规**页面](../../dlg/properties/general/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`General`](../config/general) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | 指定是否允许用 Ctrl 加字母键输入控制字符（仅限未用作快捷键的组合键）。 |
| [`LineColumnMode`](line_column_mode) | 指定显示行号和列号时的计数方式。 |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | 指定是否让屏幕上的行号和列号从 0 开始。宏中的编号不会改变。 |
| [`MarginNormal`](margin_normal) | 指定自动换行的长度，以字节为单位。仅当 [`WrapMode`](wrap_mode) 属性为 eeWrapByChar 时使用。 |
| [`MarginQuote`](margin_quote) | 指定引用行自动换行的长度，以字节为单位。仅当 [`WrapMode`](wrap_mode) 属性为 eeWrapByChar 时使用。 |
| [`NoSpaceEdge`](no_space_edge) | 指定是否在不显示行号时，让文本紧靠窗口的左边缘。 |
| [`OpenIME`](open_ime) | 指定是否在启动 EmEditor 时打开输入法编辑器 (IME)。 |
| [`PasteAnsi`](paste_ansi) | 指定是否始终以系统默认编码（而不是 Unicode）粘贴文本。 |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | 指定是否在复制和粘贴文本时保留原来的换行符。 |
| [`QuoteCharacter`](quote_character) | 指定引用行开头的字符。[**复制引用** 命令](../../cmd/edit/edit_copy_prefix)也使用此字符。 |
| [`ShowLineNumbers`](show_line_numbers) | 指定是否在左侧显示行号。 |
| [`ShowPage`](show_page) | 指定是否显示每个打印页的结束位置和页码。 |
| [`ShowRuler`](show_ruler) | 指定是否在顶部显示标尺。 |
| [`VirtualSpace`](virtual_space) | 指定是否允许光标移动到行末之后。 |
| [`WrapMode`](wrap_mode) | 指定长行是否自动换行，以及在何处换行。 |

## 示例

### \[JavaScript\]

下面的示例显示标尺和行号。

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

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
