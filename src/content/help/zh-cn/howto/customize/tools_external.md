# 使用外部工具

外部工具是从 EmEditor 启动的其他程序，例如网页浏览器或编译器。EmEditor 可以将当前文件的名称或所选文本传递给它。

1. 在 **工具** 菜单上选择 **外部工具**，然后选择 [**自定义工具**](../../cmd/tools/customize_tools)。
2. 点击 **新建**。
3. 在 **标题** 中输入名称。
4. 在 **命令** 中指定程序。要选择文件，请点击 **...** 按钮。
5. 在 **参数** 中指定要传递给程序的内容。点击 **\>** 按钮，可以插入文件路径等项目。
6. 如果程序要读取该文件，请勾选 **保存文件**，这样 EmEditor 会先保存你的更改。
7. 要在 EmEditor 中查看程序的输出，请勾选 **在输出栏中显示**。
8. 点击 **确定**。

要运行工具，请在 **工具** 菜单的 **外部工具** 中选择其名称。要将工具显示为按钮，请在 **查看** 菜单上选择 **工具栏**，然后选择 [**工具**](../../cmd/view/show_tools_bar)。

如果使用输出栏的工具一直没有结束，请按 **Ctrl+Break**。{{win}}

## 示例

这些示例适用于 Windows。在 Mac 上，请参阅[Mac 上的文件、文件夹和权限](../mac/mac_files_permissions)。

| 工具 | **命令** | **参数** | **保存文件** |
| --- | --- | --- | --- |
| Microsoft Edge | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | `"$(Path)"` | 勾选 |
| 在文件所在的文件夹中打开命令提示符 | `%WinDir%\system32\cmd.exe` | `/k cd /d "$(Dir)"` | |
| Python | `py.exe` | `"$(Path)"` | 勾选 |
| Visual C++ | `%WinDir%\system32\cmd.exe` | `/k ""C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat" && cl "$(Path)""` | 勾选 |
| Windows 用于打开该文件的程序 | `$(Path)` | | 勾选 |
| 用 Google 搜索所选文本 | `https://www.google.com/search?q=$(CurText)` | | |

在 **初始文件夹** 中输入 `$(Dir)`，可以在文件所在的文件夹中运行程序。

对于 Python，请同时勾选 **在输出栏中显示**，以便在 EmEditor 中查看结果。

## 可以使用的参数 {#arguments}

| 参数 | 含义 |
| --- | --- |
| `$(Path)` | 文件的路径 |
| `$(Dir)` | 文件所在的文件夹 |
| `$(Filename)` | 不含扩展名的文件名 |
| `$(FilenameEx)` | 包含扩展名的文件名 |
| `$(Ext)` | 扩展名 |
| `$(SelText)` | 所选文本 |
| `$(CurText)` | 所选文本；如果没有选择文本，则为光标处的单词 |
| `$(SelOrDoc)` | 所选文本；如果没有选择文本，则为整个文档 |
| `$(WordText)` | 光标处的单词 |
| `$(LineText)` | 光标所在的行 |
| `$(DocText)` | 整个文档 |
| `$(CurLine)`、`$(CurCol)` | 光标的行号和列号 |
| `$(Lines)` | 行数 |
| `$(FirstLine)` | 文档的第一行 |
| `$(ActiveString)` | 光标处显示为链接或彩色的字符串 |
| `$(CsvColumns)` | CSV 的列数 |
| `$(TabSize)`、`$(IndentSize)` | 制表符大小和缩进大小 |
| `$(Clipboard)` | 剪贴板上的文本 |
| `$(AppDir)`、`$(AppDrive)` | EmEditor 所在的文件夹和驱动器 |
| `$(AppVersion)` | EmEditor 的版本 |

你也可以使用环境变量，例如 `%WinDir%`。

## 另请参阅

- [**外部工具属性** 对话框](../../dlg/tools/properties/index)
- [跳转到另一个文件中的行](../edit/edit_tagjump)
- [在网上搜索单词](../search/search_web)
