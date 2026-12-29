# Your First Plug-in (Tutorial)

This tutorial makes a plug-in that inserts "Hello World!" into the text. You need Visual Studio with the **Desktop development with C++** workload. The free Community edition is sufficient. {{win}}

## Create the Project

1. In Visual Studio, create a new project from the **Empty Project** template for C++. Name it `MyPlugin`.
2. From the [plug-in library on GitHub](https://github.com/Emurasoft/emeditor-plugin-library), copy the files `plugin.h`, `etlframe.h`, and `exports.def` to the folder of the project.
3. In the toolbar, change the platform to **x64**. EmEditor cannot load 32-bit plug-ins.
4. On the **Project** menu, select **Properties**. At the top, select **All Configurations** and **x64**. Then change these settings:

| Page | Setting | Value |
| --- | --- | --- |
| General | Configuration Type | Dynamic Library (.dll) |
| General | C++ Language Standard | ISO C++17 Standard, or later |
| Advanced | Character Set | Use Unicode Character Set |
| Linker > Input | Module Definition File | `exports.def` |

If you use the **Dynamic-Link Library (DLL)** template instead of the empty project, delete the file `dllmain.cpp`, because `etlframe.h` already contains the function `DllMain`.

## Add the Files

Make a small picture of 16 x 16 pixels with Paint, and save it as `icon.bmp` in the folder of the project. White parts will be transparent. Then add these four files to the project.

`resource.h`:

```cpp
#define IDS_NAME     101
#define IDS_VERSION  102
#define IDB_ICON     103
```

`MyPlugin.rc`:

```
#include "resource.h"

IDB_ICON BITMAP "icon.bmp"

STRINGTABLE
BEGIN
	IDS_NAME     "My Plug-in"
	IDS_VERSION  "1.0"
END
```

`MyPlugin.h`:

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

`MyPlugin.cpp`:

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

## What the Code Does

- `etlframe.h` is a small framework. It exports [the functions that EmEditor calls](../exports/index), and passes the calls to your class. The macro `_ETL_IMPLEMENT` must be in exactly one `.cpp` file.
- The framework creates one object of the class `CMyFrame` for each window. See [Plug-ins and Several Windows (Tutorial)](windows).
- `OnCommand` runs when the user selects the plug-in. `hwndView` is the window handle of the text view. Most [inline functions](../macro/index) need it.
- `OnEvents` runs when something happens in EmEditor. See [Responding to Events (Tutorial)](events).
- `QueryStatus` tells EmEditor whether the plug-in is enabled, and whether it is displayed with a check mark.
- The constants in `enum` are the name, the icon, and other properties of the plug-in. See [Name, Icon, and Menu Text (Tutorial)](appearance).
- The other functions must exist, but they can stay empty.

The definition of `VERIFY` is important. If you define it as `_ASSERTE(f)` in all configurations, the functions that save settings do nothing in a release build.

## Build and Run

1. On the **Build** menu, select **Build Solution**. Visual Studio creates `MyPlugin.dll`.
2. In EmEditor, on the **Plug-ins** menu, select [**Customize Plug-ins**](../../cmd/tools/customize_plug_ins).
3. Click **Add**, select `MyPlugin.dll`, and click **OK**.
4. On the **Plug-ins** menu, select **My Plug-in**. The text "Hello World!" appears at the cursor position.

## See Also

- [Building and Debugging (Tutorial)](build_debug)
- [Reading and Changing Text (Tutorial)](text)
- [Plug-in or Macro?](../plugin_or_macro)
- [Updating an Old Plug-in (Tutorial)](update_plugin)
- [From a Macro to a Plug-in (Tutorial)](from_macro)
- [Sample Plug-ins](../samples)
- [A Plug-in without the Framework (Tutorial)](no_framework)
- [Terms in the Plug-in Reference](../terms)
- [Frequently Asked Questions about Plug-ins](../faq)
- [Useful Short Plug-ins (Tutorial)](recipes)
- [Building from the Command Line (Tutorial)](command_line)
- [Writing a Plug-in with an AI (Tutorial)](with_ai)
