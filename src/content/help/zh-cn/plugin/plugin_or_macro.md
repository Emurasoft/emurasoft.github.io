# 插件还是宏？

你可以用宏和插件来扩展 EmEditor。大多数任务使用宏就足够了。 {{win}}

| | 宏 | 插件 |
| --- | --- | --- |
| 语言 | JavaScript、VBScript 等 | C++ |
| 所需工具 | 只需要 EmEditor | Visual Studio |
| EmEditor Free | 可以录制和运行宏 | 不加载插件 |
| 更改和测试 | 编辑宏，然后运行 | 生成 DLL，然后重新启动 EmEditor |
| 速度 | 足以完成大多数任务 | 需要处理每个字符或每一行时更快 |
| 自己的窗口 | 仅限消息、[输入框](../macro/tutorial/tutorial_input)和[菜单](../macro/tutorial/tutorial_menu) | 任何 Windows 控件、分栏和工具栏 |
| 事件 | 宏可以在发生某些[事件](../macro/tutorial/tutorial_events)时运行，例如打开文件时 | 所有[事件](event/index)，包括键入和移动光标 |
| 共享 | 任何人都可以阅读和更改的文本文件 | DLL 文件 |
| EmEditor for Mac | 大多数宏可以运行 | 无法使用你自己的插件 |

## 适合使用宏的情况

- 任务是一系列命令、搜索或文本更改
- 你希望经常更改它
- 你也使用 EmEditor for Mac

## 适合使用插件的情况

- 需要对键入立即作出反应
- 需要带有 Windows 控件的窗口
- 使用 C++ 库或 Windows 函数
- 逐个字符地处理非常大的文件

你也可以将两者结合使用。宏可以用 [`ExecutePlugin`](../macro/editor/editor_executeplugin) 运行插件，插件可以用 [`Editor_RunMacro`](macro/editor_runmacro) 运行宏。

## 另请参阅

- [你的第一个插件 (教程)](tutorial/first_plugin)
- [宏参考](../macro/index)
- [从宏到插件 (教程)](tutorial/from_macro)
- [示例插件](samples)
- [插件常见问题](faq)
- [用 AI 编写插件 (教程)](tutorial/with_ai)
