# Building from the Command Line (Tutorial)

You can build a plug-in without the window of Visual Studio. This is useful if you write the code in EmEditor or in Visual Studio Code, if an AI app works on the project, or if a server builds each version. {{win}}

All examples use the files of [Your First Plug-in (Tutorial)](first_plugin): `MyPlugin.cpp`, `MyPlugin.h`, `MyPlugin.rc`, `resource.h`, `icon.bmp`, `plugin.h`, `etlframe.h`, and `exports.def`.

## What You Need

Install Visual Studio, or only the **Build Tools for Visual Studio**, with the **Desktop development with C++** workload. The compiler, MSBuild, and CMake are parts of it.

Then open **x64 Native Tools Command Prompt** from the Start menu. In this window, the commands of the compiler are available. In a normal command prompt they are not, or they build a 32-bit DLL that EmEditor cannot load.

## With the Compiler

These two commands in the folder of the project create `MyPlugin.dll`. You do not need a project file.

```text
rc MyPlugin.rc
cl /LD /MT /O2 /EHsc /std:c++17 /utf-8 /DUNICODE /D_UNICODE MyPlugin.cpp MyPlugin.res user32.lib advapi32.lib shell32.lib /link /DEF:exports.def
```

| Option | Meaning |
| --- | --- |
| /LD | Creates a DLL. |
| /MT | The DLL works on other computers without the Visual C++ Redistributable. |
| /O2 | Creates fast code. |
| /EHsc | Allows exceptions of C++. |
| /utf-8 | The files are in UTF-8. |
| /DUNICODE /D\_UNICODE | The Unicode character set |
| /DEF:exports.def | Exports the functions that EmEditor calls. |

If the plug-in uses more functions of Windows, the linker may need more files, such as `gdi32.lib`. The page of the function at Microsoft Learn names the file.

## With a Project of Visual Studio

If you already have a project of Visual Studio, build it with MSBuild:

```text
msbuild MyPlugin.sln /p:Configuration=Release /p:Platform=x64
```

If the solution has the new format, its name is `MyPlugin.slnx`. The DLL is in the folder `x64\Release`.

## With CMake

CMake creates the project from a short text file. Save this text as `CMakeLists.txt` in the folder of the project:

```cmake
cmake_minimum_required( VERSION 3.20 )
project( MyPlugin LANGUAGES CXX RC )

add_library( MyPlugin SHARED MyPlugin.cpp MyPlugin.rc exports.def )
target_compile_features( MyPlugin PRIVATE cxx_std_17 )
target_compile_definitions( MyPlugin PRIVATE UNICODE _UNICODE )
target_compile_options( MyPlugin PRIVATE /utf-8 )
set_target_properties( MyPlugin PROPERTIES MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>" )
```

Then run these commands:

```text
cmake -S . -B build -A x64
cmake --build build --config Release
```

The first command creates a project of Visual Studio in the folder `build`. You need it only once. The second command builds `build\Release\MyPlugin.dll`. Use it after each change. For the debug version, replace `Release` with `Debug`.

If you add a `.cpp` file, add it to the line `add_library`, and build again.

## In Visual Studio Code

1. Install the extensions **C/C++** and **CMake Tools** of Microsoft.
2. Open the folder with `CMakeLists.txt`.
3. Run **CMake: Build** from the Command Palette. If you are asked for a kit, select one that ends with **amd64**.

To start EmEditor in the debugger with F5, save this text as `.vscode\launch.json`:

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

Add the debug version of the DLL once with [**Customize Plug-ins**](../../cmd/tools/customize_plug_ins). Close this EmEditor before you build again, because it uses the DLL.

## Build and Test in One Step

A batch file can build the plug-in and then run the test macro of [Testing a Plug-in Automatically (Tutorial)](auto_test). `&&` runs the next command only if the one before was successful.

```text
cmake --build build --config Release && "C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

The two commands of CMake also work on a server that builds each version automatically, if the Build Tools are installed there. The test needs EmEditor Professional on that computer.

## See Also

- [Building and Debugging (Tutorial)](build_debug)
- [Testing a Plug-in Automatically (Tutorial)](auto_test)
- [Sharing a Plug-in (Tutorial)](share)
- [Writing a Plug-in with an AI (Tutorial)](with_ai)
