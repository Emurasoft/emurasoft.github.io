# 你的第一个插件 (教程)

本教程创建一个在文本中插入 "Hello World!" 的插件。你需要安装了 **使用 C++ 的桌面开发** 工作负载的 Visual Studio。免费的 Community 版就足够了。 {{win}}

## 创建项目

1. 在 Visual Studio 中，使用 C++ 的 **空项目** 模板创建一个新项目，并将其命名为 `MyPlugin`。
2. 从 [GitHub 上的插件库](https://github.com/Emurasoft/emeditor-plugin-library)中，将文件 `plugin.h`、`etlframe.h` 和 `exports.def` 复制到项目的文件夹。
3. 在工具栏中，将平台更改为 **x64**。EmEditor 无法加载 32 位插件。
4. 在 **项目** 菜单上选择 **属性**。在顶部选择 **所有配置** 和 **x64**，然后更改以下设置：

| 页面 | 设置 | 值 |
| --- | --- | --- |
| 常规 | 配置类型 | 动态库 (.dll) |
| 常规 | C++ 语言标准 | ISO C++17 标准或更高版本 |
| 高级 | 字符集 | 使用 Unicode 字符集 |
| 链接器 > 输入 | 模块定义文件 | `exports.def` |

如果你使用 **动态链接库 (DLL)** 模板而不是空项目，请删除文件 `dllmain.cpp`，因为 `etlframe.h` 中已经包含函数 `DllMain`。

## 添加文件

用“画图”制作一张 16 x 16 像素的小图片，并以 `icon.bmp` 为名称保存到项目的文件夹。白色部分会变为透明。然后将以下四个文件添加到项目中。

`resource.h`：

```cpp
#define IDS_NAME     101
#define IDS_VERSION  102
#define IDB_ICON     103
```

`MyPlugin.rc`：

```
#include "resource.h"

IDB_ICON BITMAP "icon.bmp"

STRINGTABLE
BEGIN
	IDS_NAME     "My Plug-in"
	IDS_VERSION  "1.0"
END
```

`MyPlugin.h`：

```cpp
#pragma once

#include <windows.h>
#include <windowsx.h>
#include <crtdbg.h>
#include <stdio.h>
#include <string>
#include <vector>
#include "resource.h"

#pragma comment( lib, "shlwapi.lib" )

#ifdef _DEBUG
#define VERIFY(f) _ASSERTE(f)
#else
#define VERIFY(f) ((void)(f))
#endif

#define ETL_FRAME_CLASS_NAME CMyFrame
#include "etlframe.h"

class CMyFrame : public CETLFrame<CMyFrame>
{
public:
	enum {
		_IDS_NAME = IDS_NAME,
		_IDS_MENU = IDS_NAME,
		_IDS_STATUS = IDS_NAME,
		_IDS_VER = IDS_VERSION,
		_USE_LOC_DLL = LOC_USE_PLUGIN_DLL,
		_IDB_BITMAP = IDB_ICON,
		_IDB_16C_24 = IDB_ICON,
		_IDB_TRUE_16_DEFAULT = IDB_ICON,
		_IDB_TRUE_16_HOT = IDB_ICON,
		_IDB_TRUE_16_BW = IDB_ICON,
		_IDB_TRUE_24_DEFAULT = IDB_ICON,
		_IDB_TRUE_24_HOT = IDB_ICON,
		_IDB_TRUE_24_BW = IDB_ICON,
		_MASK_TRUE_COLOR = RGB( 255, 255, 255 ),
		_ALLOW_OPEN_SAME_GROUP = TRUE,
		_ALLOW_MULTIPLE_INSTANCES = TRUE,
		_SUPPORT_EE_PRO = TRUE,
		_USE_CUSTOM_BAR = FALSE,
	};

	void OnCommand( HWND hwndView );
	void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam );
	BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked );

	BOOL QueryUninstall( HWND hDlg ) { return FALSE; }
	BOOL SetUninstall( HWND hDlg, LPWSTR pszCommand, LPWSTR pszParam ) { return UNINSTALL_FALSE; }
	BOOL QueryProperties( HWND hDlg ) { return FALSE; }
	BOOL SetProperties( HWND hDlg ) { return FALSE; }
	BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg ) { return FALSE; }
	BOOL UseDroppedFiles( HWND hwndView ) { return FALSE; }
	BOOL DisableAutoComplete( HWND hwndView ) { return FALSE; }
	LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam ) { return 0; }
};
```

`MyPlugin.cpp`：

```cpp
#include "MyPlugin.h"

_ETL_IMPLEMENT

void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Hello World!" );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return TRUE;
}
```

## 代码的作用

- `etlframe.h` 是一个小型框架。它导出 [EmEditor 调用的函数](../exports/index)，并将调用传递给你的类。宏 `_ETL_IMPLEMENT` 必须写在一个 `.cpp` 文件中，并且只能写在一个文件中。
- 框架会为每个窗口创建一个 `CMyFrame` 类的对象。请参阅[插件和多个窗口 (教程)](windows)。
- 当用户选择该插件时，会运行 `OnCommand`。`hwndView` 是文本视图的窗口句柄。大多数[内联函数](../macro/index)都需要它。
- 当 EmEditor 中发生事件时，会运行 `OnEvents`。请参阅[响应事件 (教程)](events)。
- `QueryStatus` 告诉 EmEditor 该插件是否可用，以及是否显示选中标记。
- `enum` 中的常数是插件的名称、图标和其他属性。请参阅[名称、图标和菜单文本 (教程)](appearance)。
- 其他函数必须存在，但可以保持为空。

`VERIFY` 的定义很重要。如果在所有配置中都将它定义为 `_ASSERTE(f)`，保存设置的函数在发布版本中就不起任何作用。

## 生成和运行

1. 在 **生成** 菜单上选择 **生成解决方案**。Visual Studio 会创建 `MyPlugin.dll`。
2. 在 EmEditor 的 **插件** 菜单上选择 [**自定义插件**](../../cmd/tools/customize_plug_ins)。
3. 点击 **添加**，选择 `MyPlugin.dll`，然后点击 **确定**。
4. 在 **插件** 菜单上选择 **My Plug-in**。光标处会出现文本 "Hello World!"。

## 另请参阅

- [生成和调试 (教程)](build_debug)
- [读取和更改文本 (教程)](text)
- [插件还是宏？](../plugin_or_macro)
- [更新旧插件 (教程)](update_plugin)
- [从宏到插件 (教程)](from_macro)
- [示例插件](../samples)
- [不使用框架的插件 (教程)](no_framework)
- [插件参考中的术语](../terms)
- [插件常见问题](../faq)
- [实用的小插件 (教程)](recipes)
- [从命令行生成 (教程)](command_line)
- [用 AI 编写插件 (教程)](with_ai)
