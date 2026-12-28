# 使用代码完成和其他源代码辅助功能 {{win}}

语言服务器是了解某种编程语言的程序。借助语言服务器，EmEditor 可以提供名称建议、显示名称的相关信息，并转到定义名称的位置。{{pro}}

EmEditor 自带 HTML、CSS、JSON、JavaScript 和 Perl 的语言服务器。

1. 打开源文件。
2. 在 **工具** 菜单上选择 [**当前配置属性**](../../cmd/tools/customize)，然后打开 [**语言服务器** 页面](../../dlg/properties/language_server/index)。
3. 勾选 **启用语言服务器协议**。
4. 在 **文档类型** 列表中选择语言。
5. 勾选 **显示完成列表** 和 **显示悬停工具提示**，然后点击 **确定**。

对于 HTML、CSS、JSON、JavaScript 和 Perl 文件，这些选项默认已勾选。

对于 C/C++ 和 Python，请先安装语言服务器。请参阅 [**语言服务器** 页面](../../dlg/properties/language_server/index)。

## 可以执行的操作

- 要查看某个名称的相关信息，请将鼠标指向它。
- 要转到定义某个名称的位置，请右键点击该名称，然后选择 [**转到定义**](../../cmd/search/go_to_definition)。
- 要在文档中查找名称，请按 **Ctrl+Shift+S**，然后输入名称的一部分。
- 要格式化所选的行，请在 **转换** 菜单上选择 [**格式化**](../../cmd/convert/format_selection)。并非所有语言服务器都支持此功能。

## 查找源代码中的错误

1. 在同一属性中，打开 [**语法检查** 页面](../../dlg/properties/validation/index)。
2. 勾选 **启用语法检查**，然后选择 **文档类型**。

EmEditor 会在每个错误下方显示红色波浪线。要在列表中查看错误，请在 **查看** 菜单上选择 [**语法检查器**](../../cmd/view/toggle_validation_bar)。

## 如果没有语言服务器

[单词自动完成插件](../plugin/plugin_wordcomplete)会提供文档中的单词和该语言的关键字作为建议。

## 另请参阅

- [将行转换为注释](../edit/edit_comment)
- [高亮指定的单词](usage_hilite)
- [格式化 JSON 和其他源代码](../edit/edit_format)
- [转到源代码中的函数](../search/search_symbols)
- [查找 CSV、JSON 和其他文件中的错误](../edit/edit_syntax_check)
