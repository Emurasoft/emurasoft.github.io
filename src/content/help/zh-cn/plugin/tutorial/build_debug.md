# 生成和调试 (教程)

EmEditor 在使用插件期间，会一直打开该插件的 DLL 文件。本页介绍在这种情况下如何生成插件，以及如何在调试器中让插件停下来。 {{win}}

## 生成之前关闭 EmEditor

如果 EmEditor 正在使用该 DLL，Visual Studio 就无法写入它，并显示错误 LNK1104（“无法打开文件”）。请关闭 EmEditor 的所有窗口。如果任务栏的通知区域中有 EmEditor 图标，请右键点击该图标，也在那里退出。

## 从 Visual Studio 启动 EmEditor

1. 在 **项目** 菜单上选择 **属性**，然后选择 **调试** 页面。
2. 在 **命令** 中输入 EmEditor 的路径，例如 `C:\Program Files\EmEditor\EmEditor.exe`。
3. 在 **命令参数** 中输入 `/sp`。如果需要打开文件，也一并输入：`/sp "C:\Projects\test.txt"`。
4. 用 [**自定义插件**](../../cmd/tools/customize_plug_ins) 添加一次 DLL 的调试版本。
5. 按 F5。EmEditor 会启动，Visual Studio 会在你的断点处停下。

选项 `/sp` 会将 EmEditor 作为单独的进程启动。如果没有它，文件会由已在运行的 EmEditor 打开，新进程随即结束，调试也会随之结束。使用 `/sp` 时，某些涉及多个窗口和标签页的功能不可用。

要调试已在运行的 EmEditor，请使用 **调试** 菜单上的 **附加到进程**，然后选择 `EmEditor.exe`。

## 测试时显示值

`OutputDebugStringW()` 会写入 Visual Studio 的 **输出** 窗口。你也可以写入 EmEditor 的输出栏：

```cpp
WCHAR sz[80];
swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
```

不要在 [`OnEvents`](events) 中留下消息框。消息框本身会改变焦点，因此在它打开期间，EmEditor 会发送更多事件。

## 发布版本

只将发布版本提供给其他人。调试版本需要只有 Visual Studio 才会安装的文件。对于发布版本，设置 **C/C++ > 代码生成 > 运行库** 决定其他电脑需要什么：

- **多线程 (/MT)**：DLL 不需要其他文件即可运行。
- **多线程 DLL (/MD)**：电脑需要安装 Visual C++ 可再发行程序包。

## 另请参阅

- [如果插件无法正常工作 (教程)](troubleshoot)
- [共享插件 (教程)](share)
- [自动测试插件 (教程)](auto_test)
- [从命令行生成 (教程)](command_line)
- [如果插件导致错误 (教程)](crash)
