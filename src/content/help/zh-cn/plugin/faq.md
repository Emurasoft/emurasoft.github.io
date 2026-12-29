# 插件常见问题

本页简要回答开发者的常见问题，并提供详细信息的链接。 {{win}}

## 开始之前

### 可以使用哪种编程语言？

最好使用 C++，因为头文件、框架和所有示例都是为 C++ 编写的。其他语言如果能够创建 64 位 DLL，并像用 C 编写的 DLL 那样导出函数，也可以使用。[不使用框架的插件 (教程)](tutorial/no_framework)中有 Rust 的示例。

普通的 .NET 类库（例如用 C# 编写的类库）无法使用，因为它不导出这样的函数。如果你更想使用 C#、Python 或其他语言，请编写一个读取和写入文本的程序，然后将其作为[外部工具](../howto/customize/tools_external)运行，或者从宏或[小型插件](tutorial/external_program)中运行。

### 哪个版本的 EmEditor 可以加载我的插件？

Windows 版的 EmEditor Professional 可以加载。EmEditor Free 和 EmEditor for Mac 不会加载你的插件。如果你的扩展功能也必须在这些版本中使用，请编写[宏](plugin_or_macro)。

### 可以免费分发或出售我的插件吗？

可以。[插件库](https://github.com/Emurasoft/emeditor-plugin-library)和[示例插件](samples)采用 MIT 许可证。只要保留版权声明和许可证文本，也可以用于商业用途。请参阅[共享插件 (教程)](tutorial/share)。

### EmEditor 每次发布新版本时，都需要重新生成插件吗？

不需要。新版本会添加函数，现有的函数会保留。只有在要使用新函数时，才需要重新生成插件。这时，请获取最新的 `plugin.h`。32 位插件是例外：必须为 x64 重新生成。请参阅[更新旧插件 (教程)](tutorial/update_plugin)。

## 插件可以做什么

### 一个插件可以有多个命令吗？

可以，但 EmEditor 只显示一个菜单项。请参阅[一个插件中的多个命令 (教程)](tutorial/several_commands)。

### 插件可以更改某些单词的颜色吗？

没有可以为文本中的特定位置着色的函数。插件可以通过宏来更改配置中高亮显示的单词，并用 [`Editor_RunMacro`](macro/editor_runmacro) 运行该宏。请参阅[更改颜色和高亮显示的单词 (教程)](../macro/tutorial/tutorial_highlight)。如果要向用户指出某处内容的位置，也可以使用[书签](tutorial/mark_text)，或[自定义分栏](tutorial/custom_bar)中的列表。

### 插件可以处理非活动文档吗？

可以读取。使用 [`Editor_GetLineW`](macro/editor_getlinew) 时，请在 [GET\_LINE\_INFO](structure/get_line_info) 中指定文档。[`Editor_DocInfoEx`](macro/editor_docinfoex) 返回路径、编码和其他信息。要更改文本，请先用 `EI_SET_ACTIVE_DOC` 激活该文档。请参阅[处理文档和文件 (教程)](tutorial/documents)。

### 其他程序可以向 EmEditor 发送插件接口的消息吗？

只能发送仅包含数字的消息。字符串或结构是内存中的地址，只在创建它的进程中有效。来自其他程序的地址可能会导致 EmEditor 崩溃。请让其他程序启动 EmEditor 并运行[宏](../macro/tutorial/tutorial_commandline)，或者编写一个与该程序通信的插件。

### 没有 EmEditor 窗口时，插件可以运行吗？

不可以。EmEditor 在启动时加载插件，并且每个函数都需要窗口句柄。

## 开发过程中

### 为什么 Visual Studio 无法写入 DLL？

因为 EmEditor 正在使用该文件。请在生成之前关闭 EmEditor。请参阅[生成和调试 (教程)](tutorial/build_debug)。

### 为什么函数返回 0 或错误？

最常见的原因有：没有设置结构的 `cbSize`，文档为只读，或者该函数在快速查看模式下或 CSV 模式以外不可用。请参阅[如果插件无法正常工作 (教程)](tutorial/troubleshoot)和[错误代码](const/error)。

### 为什么第一行在插件中是 0，在宏中是 1？

插件接口是为 C++ 设计的，而 C++ 的数组从 0 开始。向用户显示行号时，请加 1。请参阅[文本中的位置 (教程)](tutorial/positions)。

### 如何知道我的插件是否会使 EmEditor 变慢？

请在 `OnEvents` 中用 `QueryPerformanceCounter` 测量时间，并将结果写入用于调试的文件或窗口，而不要写入文档。每次按键时，该函数所需的时间通常应少于一毫秒。请将其他工作移到 [`EVENT_IDLE`](tutorial/events)、[计时器](tutorial/timer)或[线程](tutorial/thread)中。

### 在哪里可以找到能够实际运行的代码？

大多数[内联函数](macro/index)的页面都有在 EmEditor 中运行过的示例。[消息](message/index)和[结构](structure/index)的页面有指向相应函数的链接。[教程](tutorial/index)介绍完整的插件，[示例插件](samples)则是完整的项目。

## 另请参阅

- [插件教程](tutorial/index)
- [插件还是宏？](plugin_or_macro)
- [如果插件无法正常工作 (教程)](tutorial/troubleshoot)
- [插件参考中的术语](terms)
- [如果插件导致错误 (教程)](tutorial/crash)
- [用 AI 编写插件 (教程)](tutorial/with_ai)
