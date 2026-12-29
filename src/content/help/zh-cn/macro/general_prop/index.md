# GeneralProp 对象

此对象包含配置属性的 [**常规**页面](../../dlg/properties/general/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`General`](../config/general) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **允许插入控制字符** 复选框相对应。 |
| [`LineColumnMode`](line_column_mode) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **行列显示** 下拉列表框相对应。 |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **显示从0开始的行/列号** 复选框相对应。 |
| [`MarginNormal`](margin_normal) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **标准行边距** 文本框相对应。 |
| [`MarginQuote`](margin_quote) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **引用行边距** 文本框相对应。 |
| [`NoSpaceEdge`](no_space_edge) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **窗口左边缘不留空白** 复选框相对应。 |
| [`OpenIME`](open_ime) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **运行输入法编辑器** 复选框相对应。 |
| [`PasteAnsi`](paste_ansi) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **总是粘贴为系统默认编码** 复选框相对应。 |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **在剪贴板保留换行符(CR/LF)** 复选框相对应。 |
| [`QuoteCharacter`](quote_character) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **引用字符** 文本框相对应。 |
| [`ShowLineNumbers`](show_line_numbers) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **显示行号** 复选框相对应。 |
| [`ShowPage`](show_page) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **显示页码** 复选框相对应。 |
| [`ShowRuler`](show_ruler) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **显示标尺** 复选框相对应。 |
| [`VirtualSpace`](virtual_space) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **启用虚空格** 复选框相对应。 |
| [`WrapMode`](wrap_mode) | 与配置属性中 [**常规** 页面](../../dlg/properties/general/index) 上的 **自动换行** 下拉列表框相对应。 |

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
