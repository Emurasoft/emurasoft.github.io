# FontProp 对象

此对象包含配置属性的 [**自定义字体**对话框](../../dlg/properties/font/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Font`](../config/font) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`DisplayList`](display_list) | 检索用于显示的 [FontList 集合](../font_list/index)。 |
| [`PrintList`](print_list) | 检索用于打印的 [FontList 集合](../font_list/index)。 |
| [`SameFontPrint`](same_font_print) | 与自定义字体对话框中的 [**将显示字体作为打印机字体** 复选框](../../dlg/properties/font/index) 相对应。 |
| [`UsePrinterFont`](use_printer_font) | 与自定义字体对话框中的 [**在下方的列表中包含默认的打印机字体** 复选框](../../dlg/properties/font/index) 相对应。 |

## 示例

### \[JavaScript\]

下面的示例更改标准字体的大小。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
display_list
print_list
same_font_print
use_printer_font
```
