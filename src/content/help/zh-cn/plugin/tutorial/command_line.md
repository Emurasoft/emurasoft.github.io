# 从命令行生成 (教程)

不打开 Visual Studio 的窗口也可以生成插件。如果你在 EmEditor 或 Visual Studio Code 中编写代码，让 AI 应用处理项目，或者由服务器生成每个版本，这种方法会很有用。 {{win}}

所有示例都使用[你的第一个插件 (教程)](first_plugin)中的文件：`MyPlugin.cpp`、`MyPlugin.h`、`MyPlugin.rc`、`resource.h`、`icon.bmp`、`plugin.h`、`etlframe.h` 和 `exports.def`。

## 所需的工具

请安装 Visual Studio，或者只安装 **Visual Studio 生成工具**，并选择 **使用 C++ 的桌面开发** 工作负载。其中包含编译器、MSBuild 和 CMake。

然后，从“开始”菜单打开 **x64 Native Tools Command Prompt**。在此窗口中，可以使用编译器的命令。在普通的命令提示符中，这些命令不可用，或者会生成 EmEditor 无法加载的 32 位 DLL。

## 使用编译器

在项目的文件夹中运行以下两个命令，就会创建 `MyPlugin.dll`。不需要项目文件。

```text
rc MyPlugin.rc
cl /LD /MT /O2 /EHsc /std:c++17 /utf-8 /DUNICODE /D_UNICODE MyPlugin.cpp MyPlugin.res user32.lib advapi32.lib shell32.lib /link /DEF:exports.def
```

| 选项 | 含义 |
| --- | --- |
| /LD | 创建 DLL。 |
| /MT | DLL 在没有安装 Visual C++ 可再发行程序包的电脑上也能运行。 |
| /O2 | 创建运行速度快的代码。 |
| /EHsc | 允许使用 C++ 异常。 |
| /utf-8 | 文件使用 UTF-8 编码。 |
| /DUNICODE /D\_UNICODE | 使用 Unicode 字符集 |
| /DEF:exports.def | 导出 EmEditor 调用的函数。 |

如果插件还使用其他 Windows 函数，链接器可能需要更多文件，例如 `gdi32.lib`。Microsoft Learn 中该函数的页面会注明所需的文件。

## 使用 Visual Studio 项目

如果已有 Visual Studio 项目，请用 MSBuild 生成：

```text
msbuild MyPlugin.sln /p:Configuration=Release /p:Platform=x64
```

如果解决方案使用新格式，其名称为 `MyPlugin.slnx`。DLL 位于文件夹 `x64\Release` 中。

## 使用 CMake

CMake 根据一个简短的文本文件创建项目。请将以下文本以 `CMakeLists.txt` 为名称保存到项目的文件夹：

```cmake
cmake_minimum_required( VERSION 3.20 )
project( MyPlugin LANGUAGES CXX RC )

add_library( MyPlugin SHARED MyPlugin.cpp MyPlugin.rc exports.def )
target_compile_features( MyPlugin PRIVATE cxx_std_17 )
target_compile_definitions( MyPlugin PRIVATE UNICODE _UNICODE )
target_compile_options( MyPlugin PRIVATE /utf-8 )
set_target_properties( MyPlugin PROPERTIES MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>" )
```

然后运行以下命令：

```text
cmake -S . -B build -A x64
cmake --build build --config Release
```

第一个命令在文件夹 `build` 中创建 Visual Studio 项目，只需运行一次。第二个命令生成 `build\Release\MyPlugin.dll`，请在每次更改之后运行。对于调试版本，请将 `Release` 替换为 `Debug`。

如果添加了 `.cpp` 文件，请将它加到 `add_library` 行中，然后重新生成。

## 在 Visual Studio Code 中

1. 安装 Microsoft 的扩展 **C/C++** 和 **CMake Tools**。
2. 打开包含 `CMakeLists.txt` 的文件夹。
3. 从命令面板运行 **CMake: Build**。如果要求选择工具包 (kit)，请选择以 **amd64** 结尾的工具包。

要用 F5 在调试器中启动 EmEditor，请将以下文本保存为 `.vscode\launch.json`：

```json
{
	"version": "0.2.0",
	"configurations": [
		{
			"name": "EmEditor",
			"type": "cppvsdbg",
			"request": "launch",
			"program": "C:\\Program Files\\EmEditor\\EmEditor.exe",
			"args": [ "/sp" ],
			"cwd": "${workspaceFolder}"
		}
	]
}
```

请用 [**自定义插件**](../../cmd/tools/customize_plug_ins) 添加一次 DLL 的调试版本。再次生成之前，请关闭这个 EmEditor，因为它正在使用该 DLL。

## 一步完成生成和测试

批处理文件可以先生成插件，然后运行[自动测试插件 (教程)](auto_test)中的测试宏。使用 `&&` 时，只有前一个命令成功，才会运行下一个命令。

```text
cmake --build build --config Release && "C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

在自动生成每个版本的服务器上，如果安装了生成工具，也可以使用这两个 CMake 命令。要进行测试，该电脑上需要有 EmEditor Professional。

## 另请参阅

- [生成和调试 (教程)](build_debug)
- [自动测试插件 (教程)](auto_test)
- [共享插件 (教程)](share)
- [用 AI 编写插件 (教程)](with_ai)
