# IndentProp 对象

此对象包含配置属性的 [**制表符/缩进**对话框](../../dlg/properties/general/indent/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Indent`](../config/indent) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AutoIndent`](auto_indent) | 指定是否让新行使用与上一行相同的缩进。 |
| [`Begin`](begin) | 指定增加下一行缩进的字符。 |
| [`End`](end) | 指定减少所在行缩进的字符。 |
| [`EndOfStatement`](end_of_statement) | 指定表示语句结束的字符。 |
| [`IgnoreAfter`](ignore_after) | 指定一个正则表达式。在与其匹配的行之后，缩进不会自动更改。 |
| [`IndentColumns`](indent_columns) | 指定一级缩进的宽度，以字符数为单位。 |
| [`InsertSpaces`](insert_spaces) | 指定是否在按 Tab 键时插入空格，而不是制表符。 |
| [`RegExp`](reg_exp) | 指定是否将 [`Begin`](begin)、[`End`](end) 和 [`EndOfStatement`](end_of_statement) 属性视为正则表达式。 |
| [`TabColumns`](tab_columns) | 指定制表符的宽度，以字符数为单位。 |
| [`WrapIndent`](wrap_indent) | 指定是否让自动换行后的部分从该行的缩进位置开始。 |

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
