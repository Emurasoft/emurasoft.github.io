# MarkProp 对象

此对象包含配置属性的 [**段落标记**页面](../../dlg/properties/marks/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Mark`](../config/mark) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | 指定是否为 CR 和 LF 显示不同的标记。 |
| [`ShowControlCharacters`](show_control_characters) | 指定是否显示控制字符。 |
| [`ShowDBSpaces`](show_db_spaces) | 指定是否为全角空格显示标记。 |
| [`ShowEOF`](show_eof) | 指定是否在文档末尾显示标记。 |
| [`ShowIndentGuides`](show_indent_guides) | 指定是否用垂直线显示缩进。 |
| [`ShowReturns`](show_returns) | 指定是否为换行符显示标记。 |
| [`ShowSpaces`](show_spaces) | 指定是否为空格显示标记。 |
| [`ShowTabs`](show_tabs) | 指定是否为制表符显示标记。 |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | 指定是否显示你自定义的垂直参考线。 |

## 示例

### \[JavaScript\]

下面的示例显示空格和制表符。

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
cr_lf_different
show_control_characters
show_db_spaces
show_eof
show_indent_guides
show_returns
show_spaces
show_tabs
show_user_defined_guides
```
