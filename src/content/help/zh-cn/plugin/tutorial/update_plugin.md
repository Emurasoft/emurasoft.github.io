# 更新旧插件 (教程)

为旧版本的 EmEditor 编写的插件，通常只需要少量更改。 {{win}}

## 生成 x64 版本

从版本 25.2 开始，Windows 版 EmEditor 仅提供 64 位版本，无法加载 32 位插件。如果你没有源代码，请向作者索取 64 位版本。

1. 在当前版本的 Visual Studio 中打开项目，并让它更新项目。
2. 从[插件库](https://github.com/Emurasoft/emeditor-plugin-library)中，将最新的文件 `plugin.h`、`etlframe.h` 和 `exports.def` 复制到项目中。
3. 在 **配置管理器** 中，添加平台 **x64**。
4. 对照[第一个页面](first_plugin)，检查项目的设置。
5. 生成插件，并更正错误。

## 错误和更正方法

| 编译器的消息 | 更正方法 |
| --- | --- |
| C2664：无法将参数从 `POINT *` 转换为 `POINT_PTR *` | 对于文本中的位置，请使用 [`POINT_PTR`](../structure/point_ptr)。 |
| C2664：无法将参数从 `SIZE *` 转换为 `SIZE_PTR *` | 请使用 [`SIZE_PTR`](../structure/size_ptr)。 |
| C2039：`cb` 不是 `_GET_LINE_INFO` 的成员 | 请使用 `cch`。它是以字符为单位的缓冲区大小。 |
| C2065：`EVENT_LANGUAGE`：未声明的标识符 | 请使用 `EVENT_UI_CHANGED`。 |
| C2065：`LFI_USE_TEMP_FILE`：未声明的标识符 | 请使用 `LFI_USE_DISK_MODE`。 |
| C2065：`GWL_USERDATA`：未声明的标识符 | 请使用 `GetWindowLongPtr`、`SetWindowLongPtr` 和 `GWLP_USERDATA`。 |
| C2039：`UserMessage` 不是 `CMyFrame` 的成员 | 请将该函数添加到你的类中。`UseDroppedFiles`、`DisableAutoComplete` 和 `PreTranslateMessage` 也是如此。[框架函数](../framework/index)列出了类必须具有的所有函数。 |
| C2039：`_USE_CUSTOM_BAR` 不是 `CMyFrame` 的成员 | 请将该常数添加到 `enum` 中。请参阅[所需的成员变量](../member_variables/index)。 |
| C3861：`Editor_Insert`：找不到标识符 | 请使用末尾带有 `W` 的函数，此处为 `Editor_InsertW`。 |

## 不能忽略的警告

| 警告 | 含义 |
| --- | --- |
| C4244、C4267 | 将 64 位数字放入了 32 位变量，例如将行数放入了 `int`。请使用 `UINT_PTR` 或 `LONG_PTR`。 |
| C4302、C4311、C4312 | 将指针或句柄放入了 32 位变量。插件会崩溃。请使用 `LONG_PTR`。 |

## 使用新函数

- 文本为 Unicode。请使用以 `W` 结尾的函数，并使用 `WCHAR` 代替 `TCHAR`。
- `Editor_FindReplace` 取代了几个旧函数，并返回匹配项的数量。
- 使用 `EI_GET_BAR_TEXT_COLOR` 和其他命令，窗口可以跟随主题。请参阅[深色模式和高分辨率 (教程)](dark_mode)。
- [各版本的新函数](../versions)列出了每个版本中添加的函数。

## 另请参阅

- [你的第一个插件 (教程)](first_plugin)
- [如果插件无法正常工作 (教程)](troubleshoot)
- [共享插件 (教程)](share)
