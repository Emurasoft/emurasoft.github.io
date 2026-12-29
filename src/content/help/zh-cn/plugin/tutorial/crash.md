# 如果插件导致错误 (教程)

如果插件使用了错误的地址，或者没有捕获异常，Windows 通常会关闭整个程序。EmEditor 会捕获其中的许多错误。本页介绍用户会看到什么，以及如何在代码中找到出错的位置。 {{win}}

## 会发生什么

| 出错的位置 | EmEditor 的行为 |
| --- | --- |
| `OnCommand`、`OnEvents`、`QueryStatus` | 显示“**插件出现应用程序错误。**”，以及 DLL 的路径和函数的名称。 |
| 插件的线程，或插件自己的窗口的窗口过程 | 显示有关该错误的消息，然后关闭。 |
| 计时器函数（不指定窗口的 `SetTimer`） | 没有任何反应。Windows 会忽略该错误，函数的其余部分不会运行。 |

在第一种情况下，用户可以从三个按钮中选择一个：

- **禁用** 会在 [**自定义插件**](../../cmd/tools/customize_plug_ins) 中关闭该插件。用户可以在那里重新打开它。
- **忽略** 会继续运行。插件的函数在出错的位置结束，因此它的工作没有完成。
- **关闭 EmEditor** 会关闭 EmEditor，并创建崩溃报告。

即使 EmEditor 继续运行，插件也没有释放内存或关闭文件，还可能已经损坏了 EmEditor 的数据。请保存文档，然后重新启动 EmEditor。在你的代码中，请捕获可以预料的错误。请参阅[编写可靠的插件 (教程)](reliable)。

## 崩溃报告

崩溃报告是一个文本文件，名称由 `Crash-` 加上日期和时间组成。它位于文件夹 `C:\ProgramData\Emurasoft\EmEditor\Error` 中。如果 EmEditor 将设置保存在 INI 文件中（便携版就是如此），则位于 EmEditor 文件夹下的 `Error` 文件夹中。消息中有指向该文件夹的链接。如果你的插件的用户报告错误，请对方提供此文件。该文件包含电脑上的路径，因此请不要公开。

以下几行对你很重要：

```text
Exception Code: 0xC0000005 (STATUS_ACCESS_VIOLATION), AV: write at 0x0000000000000000
...
=== Stack ===
00007FF906FF18A2 (MyPlugin): CMyFrame::OnCommand
...
C:\Projects\MyPlugin\MyPlugin.dll:MyPlugin.dll (00007FF906FF0000), size: 151552
...
SuspectModule: C:\Projects\MyPlugin\MyPlugin.dll
```

- `Exception Code` 是错误的类型。在此示例中，插件向地址 0 写入了数据，也就是使用了空指针。
- `Stack` 之后的各行显示错误发生在哪些函数中。第一行是最内层的函数。
- `SuspectModule` 是很可能导致该错误的文件。

| 代码 | 含义 |
| --- | --- |
| 0xC0000005 | 错误的地址：空指针、已删除的对象或过大的索引 |
| 0xE06D7363 | 未捕获的 C++ 异常 |
| 0xC00000FD | 堆栈空间不足：函数无休止地调用自身，或者局部变量过大 |
| 0xC0000094 | 除以零 |

## 函数的名称

函数的名称保存在 PDB 文件中，Visual Studio 会将该文件与 DLL 一起创建。如果 DLL 所在的文件夹中有 `MyPlugin.pdb`，报告就会显示这些名称。如果没有此文件，名称会缺失，或者显示另一个函数的名称，通常是 `PlugInProc`。因此，如果用户没有 PDB 文件，请不要相信其报告中的名称。

不过，你仍然可以自己找到该函数：

1. 将 **链接器 > 调试 > 生成映射文件** 设置为 **是 (/MAP)**，并为你共享的每个版本保留文件 `MyPlugin.map` 和 `MyPlugin.pdb`。
2. 地址是十六进制数。用堆栈中的地址减去 DLL 的地址。在此示例中，`00007FF906FF18A2` 减去 `00007FF906FF0000` 等于 `18A2`。
3. 加上 DLL 的默认地址 `180000000`。结果为 `1800018A2`。
4. 在映射文件的 **Rva+Base** 列中，查找起始位置不超过此地址的最后一个函数：

```text
 0001:000008a0       ?OnCommand@CMyFrame@@UEAAXPEAUHWND__@@@Z 00000001800018a0 f   MyPlugin.obj
```

## 用调试器查找错误

如果你自己可以重现该错误，使用调试器会更快。请按照[生成和调试 (教程)](build_debug)中的说明从 Visual Studio 启动 EmEditor。调试器会在导致错误的行停下。如果因为 EmEditor 捕获了错误而没有停下，请选择 **调试 > 窗口 > 异常设置**，然后打开 **Win32 Exceptions** 和 **C++ Exceptions**。

如果错误只是偶尔发生：

- 为计算部分编写一个测试程序，并在其中打开 **C/C++ > 常规 > 启用 AddressSanitizer**。代码在缓冲区之外进行读取或写入时，程序会停止。
- 检查文档的文本更改之后，指向字符串的指针是否仍然有效。
- 检查在 `EVENT_CLOSE_FRAME` 之后，是否仍有线程、计时器或窗口存在。

## 另请参阅

- [编写可靠的插件 (教程)](reliable)
- [生成和调试 (教程)](build_debug)
- [如果插件无法正常工作 (教程)](troubleshoot)
- [在后台执行耗时的工作 (教程)](thread)
