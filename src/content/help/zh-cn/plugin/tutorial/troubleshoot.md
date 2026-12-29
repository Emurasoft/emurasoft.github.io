# 如果插件无法正常工作 (教程)

以下是编写插件时最常见的问题。 {{win}}

## Visual Studio 中的错误

| 消息 | 解决方法 |
| --- | --- |
| `SNDMSG`：找不到标识符 | 在 `etlframe.h` 之前添加 `#include <windowsx.h>`。 |
| `VERIFY`：找不到标识符 | 在 `etlframe.h` 之前定义 `VERIFY`。 |
| `ETL_FRAME_CLASS_NAME`：`etlframe.h` 中出现错误 | 在 `etlframe.h` 之前，将 `ETL_FRAME_CLASS_NAME` 定义为你的类的名称。 |
| 无法解析的外部符号 `__imp_PathIsRelativeW` | 添加 `#pragma comment( lib, "shlwapi.lib" )`。 |
| 无法解析的外部符号 `_ETLCreateFrame` | 在一个 `.cpp` 文件中写上 `_ETL_IMPLEMENT`。 |
| `DllMain` 已经定义 | 删除项目模板的 `dllmain.cpp`。 |
| `etlframe.h` 的符号已经定义 | 多个 `.cpp` 文件包含了该头文件。除其中一个文件外，在所有文件的 `#include "etlframe.h"` 之前写上 `#define EE_EXTERN_ONLY`。 |
| LNK1104：无法打开文件 `MyPlugin.dll` | EmEditor 正在使用该文件。请关闭 EmEditor。 |

## 插件没有出现在 EmEditor 中

- EmEditor Free 不会加载插件。请确认正在使用 EmEditor Professional。
- DLL 必须是 64 位 DLL。请检查平台是否为 **x64**。
- 必须导出函数。请检查在你要生成的配置中，**模块定义文件** 是否为 `exports.def`。
- 如果更改了 `OnEvents` 或导出文件，请检查所有[需要导出的函数](../exports/index)是否仍然存在。
- 在其他电脑上，使用 /MD 生成的 DLL 需要 Visual C++ 可再发行程序包。

## 插件没有任何反应

- 检查是否调用了 `OnCommand`：设置断点，或写入输出栏。
- 函数失败时会返回 0 或负值。请检查返回值。[错误代码](../const/error)页面列出了错误代码。
- 如果文档为只读，则无法更改文本。
- 许多结构都有成员 `cbSize`。如果没有设置该成员，消息会被忽略。
- 行和列在插件中从 0 开始，但在宏中从 1 开始。

## 发布版本不保存设置

请参阅[保存设置 (教程)](settings)。

## EmEditor 关闭或停止响应

- 不要在 `OnEvents` 中调用会显示消息框的函数。
- 设置结构的所有成员。定义结构时，请写上 `= { 0 }`。
- 除非函数的页面说明可以使用空指针 (NULL)，否则不要对字符串使用空指针。对于 [`Editor_EditTemp`](../macro/editor_edittemp)，如果没有图标，请使用 `L""`。
- 发生 `EVENT_CLOSE_FRAME` 时，请停止线程和计时器。
- 要确认原因是否在于你的插件，请在 **自定义插件** 中将其关闭。
- 如果 EmEditor 显示“**插件出现应用程序错误。**”，或者 EmEditor 关闭，请参阅[如果插件导致错误 (教程)](crash)。

## 另请参阅

- [生成和调试 (教程)](build_debug)
- [你的第一个插件 (教程)](first_plugin)
- [编写可靠的插件 (教程)](reliable)
- [自动测试插件 (教程)](auto_test)
- [插件常见问题](../faq)
- [如果插件导致错误 (教程)](crash)
