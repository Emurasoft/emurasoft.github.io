# 在网上搜索单词

你可以添加一个按钮，用来在网上搜索光标处的单词。结果会在网页浏览器中打开。

## 添加工具

1. 在 **工具** 菜单上选择 **外部工具**，然后选择 [**自定义工具**](../../cmd/tools/customize_tools)。
2. 点击 **新建**。
3. 在 **标题** 中输入名称，例如“网页搜索”。
4. 在 **命令** 中输入以下地址之一：

| 网站 | **命令** |
| --- | --- |
| Google | `https://www.google.com/search?q=$(CurText)` |
| Bing | `https://www.bing.com/search?q=$(CurText)` |
| Wikipedia | `https://zh.wikipedia.org/w/index.php?search=$(CurText)` |

5. 点击 **确定**。

`$(CurText)` 是所选文本。如果没有选择文本，则为光标处的单词。

## 搜索

1. 点击一个单词，或选择几个单词。
2. 在 **工具** 菜单上选择 **外部工具**，然后选择你的工具的名称。

如果要使用按钮，请在 **查看** 菜单上选择 **工具栏**，然后选择 [**工具**](../../cmd/view/show_tools_bar)。你也可以为该工具指定[键盘快捷键](../customize/usage_keyboard)。

## 在 EmEditor 中搜索

1. 在 **查看** 菜单上选择 [**网页浏览器**](../../cmd/view/view_web)。{{pro}}
2. 在地址栏中输入单词，然后按 **Enter** 键。

要使用其他搜索网站，请在 **自定义** 对话框的 [**网页浏览器** 页面](../../dlg/customize/web/index)上更改 **搜索**。

## 另请参阅

- [使用外部工具](../customize/tools_external)
- [打开文档中的链接](../view/view_link)
- [使用与 AI 聊天插件](../plugin/plugin_chat_with_ai)
