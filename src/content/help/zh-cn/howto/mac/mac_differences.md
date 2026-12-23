# EmEditor for Windows 与 EmEditor for Mac 的区别

在本帮助中，标有 {{mac}} 的项目仅适用于 EmEditor for Mac，标有 {{win}} 的项目仅适用于 EmEditor for Windows。没有任何标记的项目适用于两者。

## 概述

| 功能 | EmEditor for Windows | EmEditor for Mac |
| --- | --- | --- |
| 系统要求 | Windows 8.1 或更高版本 (x64) | Apple 芯片上的 macOS 26 或更高版本 |
| 超大文件、快速查看模式、CSV、排序、删除重复行 | 是 | 是 |
| 查找、替换、在文件中查找、在文件中替换、批处理查找和替换、筛选 | 是 | 是 |
| 比较、工作区、打印、打印预览 | 是 | 是 |
| Markdown 设计视图、迷你地图、拼写检查、`.editorconfig` | 是 | 是 |
| 二进制(ASCII 视图)和二进制(十六进制视图)、大文件控制器 | 是 | 是 |
| 语法检查器 | HTML、CSS、JSON、CSV、XML 以及语言服务器 (LSP) | CSV、JSON、XML |
| 语言服务器 (LSP)：格式化选区、转到定义、快速启动中的符号 | 是 | 否 |
| 宏 | JavaScript、JavaScript (V8)、VBScript 以及其他脚本语言 | JavaScript (JavaScriptCore)。请参阅 [Mac 上的宏](mac_macros) |
| EmEditor 附带的插件（字数统计、打开的文档、搜索、资源管理器、单词自动完成、代码片段、项目、提交列表、网页预览、与 AI 聊天） | 是 | 是 |
| 第三方插件 | 是 | 否 |
| AI 菜单、AI 辅助写作、与 AI 聊天 | 是 | 是（与 AI 聊天中没有 PowerShell 工具） |
| MCP 服务器 | 是 | 是 |
| 外部工具、输出栏、网页浏览器栏 | 是 | 是。请参阅 [Mac 上的文件、文件夹和权限](mac_files_permissions) |
| 通过同步文件夹同步设置 | 是 | 是（与 Windows 共享）。请参阅[在 Mac 上迁移和同步设置](mac_settings) |
| 导入设置 | 注册表 (.reg) 或 INI 文件 | EmEditor for Mac 的设置，以及从 .reg 文件或 INI 文件导入 EmEditor for Windows 的设置 |
| 便携式设置（INI 文件） | 是 | 否 |
| 快捷键 | Windows 风格 | Mac 默认风格或 Windows 风格。请参阅 [EmEditor for Mac 的键盘快捷键](mac_shortcuts) |
| 自定义菜单（上下文菜单、标签菜单、用户菜单） | 是 | 是 |
| 自定义菜单（主菜单） | 是 | 否 |
| **自定义** 对话框的 **文本呈现**、**快捷方式** 和 **网络代理** 页面 | 是 | 否 |
| 托盘图标、跳转列表 | 是 | 否 |
| Shell 集成 | 文件资源管理器的上下文菜单 | 访达的 **服务** 菜单 |
| 命令行 | `EmEditor.exe` | 终端中的 `emeditor` 命令，选项相同。请参阅[在终端中使用 emeditor 命令](mac_commandline) |
| 授权 | 订阅、注册密钥、终身授权 | 订阅和有到期日的注册密钥。请参阅[注册 EmEditor for Mac](mac_registration) |

## 术语

本帮助使用 Windows 的名称。在 Mac 上，请按如下方式理解：

Windows | Mac
--|--
Ctrl、Alt、Windows 键 | ⌘ (Command) 或 ⌃ (Control)、⌥ (Option)、⌘ (Command)。请参阅 [EmEditor for Mac 的键盘快捷键](mac_shortcuts)
右键单击 | 按住 Control 键点按，或用双指点按
文件资源管理器 | 访达
命令提示符、PowerShell | 终端
注册表、INI 文件 | EmEditor 的[设置文件夹](mac_settings)
回收站 | 废纸篓
通知区域（托盘） | 不可用
**帮助** 菜单上的 **关于 EmEditor**、**检查更新** | **EmEditor** 菜单上的相同命令
**工具** 菜单上的 **自定义** | 也可使用 **EmEditor** 菜单上的 **设置** (⌘,)

## 文件

- **换行符。** 新文件在 Mac 上使用 LF 换行符，在 Windows 上使用 CR+LF。
- **编码。** Mac 没有系统默认 (ANSI) 代码页。**系统默认** 表示 UTF-8，**粘贴为系统默认编码** 与 **粘贴** 相同。
- **权限。** EmEditor for Mac 只能使用你授予它的文件和文件夹。请参阅 [Mac 上的文件、文件夹和权限](mac_files_permissions)。
- **文件关联。** 请使用访达中的 **显示简介** 将 EmEditor 设为某种文件类型的默认应用。**与 EmEditor 关联** 按钮不可用。

## 窗口和标签页

- 标签栏是 EmEditor 自己的标签栏，与在 Windows 上一样，在 **自定义** 对话框的 [**标签页** 页面](../../dlg/customize/tab/index)上自定义。不显示 macOS 的标签栏。
- 主菜单是 macOS 的菜单栏。它不能隐藏，也不能自定义。
- **窗口** 菜单上有 **最小化**、**缩放** 以及 macOS 的其他命令。按住 ⌥ 可将 **最小化** 变为 **全部最小化**。
- 布局的 **全屏** 使用 macOS 的全屏幕。
- 对话框使用系统字体；有关对话框字体的选项不可用。

## 显示

- **App 主题。** 可以使用 **系统**、**亮**、**暗** 和 **很暗**。选择 **系统** 时，EmEditor 在 macOS 为浅色外观时使用 **亮**，在 macOS 为深色外观时使用 **很暗**。
- **字体。** 字体的字符集、DirectWrite 以及 **文本呈现** 页面适用于 Windows。EmEditor for Mac 使用 Core Text 绘制文本。
- **拼写。** EmEditor for Mac 使用 macOS 的拼写检查器及其词典，而不是 Hunspell 词典。
- **输入法。** macOS 自行切换输入法；**重新转换** 以及切换 IME 的命令不可用。

## “自定义”对话框

除以下页面外，各页面与 Windows 上相同：

- **文本呈现**、**快捷方式** 和 **网络代理**：不可用。
- [**帮助**](../../dlg/customize/help/index)：只能使用在线帮助。
- [**更新**](../../dlg/customize/update/index)：没有下载文件夹，也没有日志文件。
- [**菜单**](../../dlg/customize/menus/index)：主菜单、托盘图标菜单和跳转列表不能自定义。
- [**文件**](../../dlg/customize/file/index)：**与 EmEditor 关联** 以及有关检测所有编码的选项不可用。
- [**搜索**](../../dlg/customize/search/index)：正则表达式引擎为 Onigmo（Ruby 和 Perl 语法）；Boost.Regex 不可用。
- [**语法检查**](../../dlg/customize/validation/index)：不检查 HTML 和 CSS，其检查器的选项不可用。
- [**鼠标**](../../dlg/customize/mouse/index)：使用 ⌘ 和鼠标滚轮更改字体大小。
- 配置属性的 **语言服务器** 页面：不可用。

## 插件

EmEditor 附带的插件内置于 EmEditor for Mac 中。{{pro}} 你不能添加其他开发者的插件，因此 **自定义插件** 对话框中的 **添加**、**删除** 和 **卸载** 不可用。

- **资源管理器**：显示你通过 **选择文件夹** 选择的文件夹。上下文菜单上有 **在访达中显示**、**重命名** 和 **移到废纸篓**。
- **项目**：显示解决方案和项目的树。符号列表、工具和 **运行** 不可用。
- **提交列表**：用于本地仓库。**拉取**、**推送** 和 **获取** 不可用。
- **网页预览**：使用 macOS 的网页视图 (WebKit)。
- **代码片段**：代码片段不能运行命令行。
- **与 AI 聊天**：PowerShell 工具不可用。MCP 连接器需要 EmEditor for Mac v26.5.2 或更高版本。有关 EmEditor 自身的 MCP 服务器，请参阅 [EmEditor MCP 服务器](../mcp/index)。

## 打印

- **打印** 显示 macOS 的打印对话框，该对话框也可以存储为 PDF。**页面设置** 按每个配置保存。
- **打印预览** 与在 Windows 上一样，是 EmEditor 自己的窗口。
- 打印使用配置的显示字体。

## 故障报告

如果 EmEditor for Mac 意外退出，下次启动时会显示 **故障报告** 对话框。请输入你的电子邮件地址以及崩溃前所做的操作，然后点击 **发送故障报告**。如果在 **自定义** 对话框的 [**工作区** 页面](../../dlg/customize/workspace/index)上选择了 **崩溃时保存工作区**，EmEditor 会先询问是否恢复未保存的文档。

## 仅限 Mac

- **EmEditor** 菜单上的 **安装命令行工具**、**服务**、**隐藏 EmEditor** 和 **隐藏其他**
- **文件** 菜单上的 **页面设置** 和 **允许此文件夹中的 .editorconfig**
- 启动窗口中的 **快捷键**
- **自定义工具** 对话框中的 **辅助脚本**
