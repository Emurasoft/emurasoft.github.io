# EmEditor 附带的宏 (教程) {{win}}

EmEditor for Windows 附带了一些宏，位于 EmEditor 安装文件夹下的 `Macros` 文件夹中。你可以使用这些宏，也可以通过阅读它们来了解实际的宏是如何编写的。

| 宏 | 功能 |
| --- | --- |
| `Sum.jsee` | 显示选区中数字的总和。点击 **确定** 可以复制结果。 |
| `ValidateXml.jsee` | 检查文档是否为正确的 XML，并在输出栏中显示错误。 |
| `AutoCopy.jsee` | 打开或关闭 [**自动复制**](../../cmd/edit/auto_copy)。 |
| `IPTip.jsee` | 显示 IP 地址所属的国家或地区。它需要一个由你自行下载的数据库。下载地址和文件夹写在宏的开头几行中。 |
| `WrapTags.jsee` | 与 [**代码片段** 插件](../../howto/plugin/plugin_snippets)配合使用，在所选文本两侧加上 HTML 或 XML 标签。 |
| `SymbolList.jsee`、`GoToDefinition.jsee`、`ParameterInfo.jsee`、`PopBrowseContext.jsee` | 与 [**项目** 插件](../../howto/plugin/plugin_projects)配合使用，处理项目中的函数。 |
| `AI.jsee` | 向 OpenAI 询问有关所选文本的问题。它需要 API 密钥。EmEditor 的 [**AI** 命令](../../cmd/ai/index)用起来更简单。 |

## 将宏添加到“我的宏”

1. 在 **宏** 菜单上选择 [**自定义**](../../cmd/macros/customize_macro)，然后打开 [**我的宏** 页面](../../dlg/macro_customize/my_macros/index)。
2. 点击 **添加**，然后选择该宏。

## 更改宏

请不要更改此文件夹中的文件，因为更新 EmEditor 时会替换这些文件。请将宏复制到你自己的文件夹（例如“文档”文件夹中的 `My Macros`），然后更改副本。

## 另请参阅

- [实用的简短宏 (教程)](tutorial_recipes)
- [宏](../../howto/macro/index)
