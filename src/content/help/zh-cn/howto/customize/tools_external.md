# 外部工具示例

在下面的示例中，**图标文件** 是在 [**外部工具属性** 对话框](../../dlg/tools/properties/index) 中勾选 **自定义图标** 后，在 **此文件中的示例图标** 中指定的文件。

- 打开 **Microsoft Edge**

**命令**: C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

**参数**: "$(Path)"

**初始文件夹**: $(Dir)

**图标文件**: C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

勾选 **保存文件**

- 打开 **资源管理器**

**命令**: %WinDir%\\explorer.exe

**参数**: $(Dir)

**初始文件夹**: $(Dir)

**图标文件**: %WinDir%\\explorer.exe

- 打开 **命令提示符**

**命令**: %WinDir%\\system32\\cmd.exe

**参数**: $(Dir)

**初始文件夹**: $(Dir)

**图标文件**: %WinDir%\\system32\\cmd.exe

- 使用 **Visual C++** 编译

**命令**: %WinDir%\\system32\\cmd.exe

**参数**: /k "C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\VC\\Auxiliary\\Build\\vcvars64.bat"&&cl $(Path)

**初始文件夹**: $(Dir)

**图标文件**: C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\Common7\\IDE\\devenv.exe

勾选 **保存文件**

- 运行关联的程序

**命令**: $(Path)

**参数**:

**初始文件夹**: $(Dir)

**图标文件**:

勾选 **保存文件**

- 使用 **Google** 搜索光标处的单词或所选文本

**命令**: https://www.google.com/search?q=$(CurText)

**参数**:

**初始文件夹**:

**图标文件**:

你可以在**命令**、**参数**和**初始文件夹**中使用以下预定义参数。

$(Path) 文件的完整路径名。

$(Dir) 文件所在的目录名。

$(Filename) 不带扩展名的文件名。

$(Ext) 文件扩展名。

$(CurLine) 光标所在的逻辑行号。

$(CurText) 如果已选择则为所选文本，否则为光标处的单词。

你也可以指定环境变量，例如 %WinDir%。
