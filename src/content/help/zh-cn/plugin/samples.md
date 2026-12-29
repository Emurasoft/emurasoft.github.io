# 示例插件

Emurasoft 在 GitHub 上公开了多个插件的源代码。这些示例采用 MIT 许可证，因此你可以在自己的插件中使用其代码。 {{win}}

## 应该阅读哪个示例？

| 示例 | 插件的功能 | 可以学到的内容 |
| --- | --- | --- |
| [HelloWorld](https://github.com/Emurasoft/HelloWorld) | 插入文本 | 使用框架的最小项目 |
| [OpenDocuments](https://github.com/Emurasoft/OpenDocuments) | 在分栏中列出打开的文档 | 带有列表视图、图标和上下文菜单的自定义分栏 |
| [Search](https://github.com/Emurasoft/Search) | 查找文档中的所有匹配项，并在分栏中列出 | 用正则表达式进行搜索，并在发生事件时更新结果 |
| [WordCount](https://github.com/Emurasoft/WordCount) | 计算字符、单词、行以及正则表达式匹配项的数量 | 自定义分栏中的列表视图，以及用于设置的对话框 |
| [CharacterCount](https://github.com/Emurasoft/CharacterCount) | 计算字符数 | 设置，以及使用 GoogleTest 的测试 |
| [HTMLBar](https://github.com/Emurasoft/HTMLBar) | 添加用于插入 HTML 标签的工具栏 | 用户可以自定义的工具栏 |

有些示例比本网站的教程更早。如果示例和教程用不同的方法完成同一项任务，请优先采用教程中的方法。

## 生成示例

1. 安装 Visual Studio 以及 **使用 C++ 的桌面开发** 工作负载。
2. 下载存储库，然后打开其解决方案文件 (`.sln`)。如果某个库的文件夹是空的，请运行 `git submodule update --init --recursive`。
3. 如果 Visual Studio 找不到旧版本的工具，请在 **项目** 菜单上选择 **重定解决方案目标**。
4. 选择平台 **x64**，然后生成解决方案。
5. 用 [**自定义插件**](../cmd/tools/customize_plug_ins) 添加 DLL 文件。

## 你自己的项目

请不要从大型示例开始。请先创建[你的第一个插件 (教程)](tutorial/first_plugin)中的项目，然后从示例中复制所需的部分。

如果要公开你的插件，请参阅[共享插件 (教程)](tutorial/share)。

## 另请参阅

- [插件教程](tutorial/index)
- [如何创建 EmEditor 插件 (英文)](https://github.com/Emurasoft/tutorial)
- [插件库文件](https://github.com/Emurasoft/emeditor-plugin-library)
- [插件常见问题](faq)
- [实用的小插件 (教程)](tutorial/recipes)
