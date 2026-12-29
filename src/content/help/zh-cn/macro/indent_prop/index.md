# IndentProp 对象

此对象包含配置属性的 [**制表符/缩进**对话框](../../dlg/properties/general/indent/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Indent`](../config/indent) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AutoIndent`](auto_indent) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **启用自动缩进** 复选框相对应。 |
| [`Begin`](begin) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **开始缩进** 文本框相对应。 |
| [`End`](end) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **结束缩进** 文本框相对应。 |
| [`EndOfStatement`](end_of_statement) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **语句结束** 文本框相对应。 |
| [`IgnoreAfter`](ignore_after) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **忽略正则表达式之后的内容** 文本框相对应。 |
| [`IndentColumns`](indent_columns) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **缩进间距** 文本框相对应。 |
| [`InsertSpaces`](insert_spaces) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **将制表符转换为空格** 复选框相对应。 |
| [`RegExp`](reg_exp) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **使用正则表达式** 复选框相对应。 |
| [`TabColumns`](tab_columns) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **Tab 间距** 文本框相对应。 |
| [`WrapIndent`](wrap_indent) | 与 [**制表符/缩进** 对话框](../../dlg/properties/general/indent/index) 上的 **换行缩进** 复选框相对应。 |

## 示例

### \[JavaScript\]

下面的示例使用四个空格代替制表符。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
auto_indent
begin
end
end_of_statement
ignore_after
indent_columns
insert_spaces
reg_exp
tab_columns
wrap_indent
```
