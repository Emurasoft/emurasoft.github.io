# 您的第一個外掛程式 (教學)

本教學會製作一個在文字中插入「Hello World!」的外掛程式。您需要 Visual Studio，並且必須安裝 **使用 C++ 的桌面開發** 工作負載。使用免費的 Community 版本就已足夠。 {{win}}

## 建立專案

1. 在 Visual Studio 中，使用 C++ 的 **空白專案** 範本建立新專案，並命名為 `MyPlugin`。
2. 從 [GitHub 上的外掛程式程式庫](https://github.com/Emurasoft/emeditor-plugin-library)將 `plugin.h`、`etlframe.h` 和 `exports.def` 檔案複製到專案的資料夾。
3. 在工具列上，將平台變更為 **x64**。EmEditor 無法載入 32 位元的外掛程式。
4. 在 **專案** 功能表中，選擇 **屬性**。在頂端選擇 **所有組態** 和 **x64**，然後變更下列設定：

| 頁面 | 設定 | 值 |
| --- | --- | --- |
| 一般 | 組態類型 | 動態程式庫 (.dll) |
| 一般 | C++ 語言標準 | ISO C++17 標準或更新的標準 |
| 進階 | 字元集 | 使用 Unicode 字元集 |
| 連結器 > 輸入 | 模組定義檔 | `exports.def` |

如果您使用 **動態連結程式庫 (DLL)** 範本，而不是空白的專案，請刪除 `dllmain.cpp` 檔案，因為 `etlframe.h` 已經包含 `DllMain` 函式。

## 加入檔案

使用小畫家製作一張 16 x 16 像素的小圖片，並在專案的資料夾中儲存為 `icon.bmp`。白色的部分會變成透明。然後將下列四個檔案加入專案。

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

## 程式碼的作用

- `etlframe.h` 是一個小型框架。它會匯出 [EmEditor 呼叫的函式](../exports/index)，並將這些呼叫轉交給您的類別。`_ETL_IMPLEMENT` 巨集必須寫在一個 `.cpp` 檔案中，而且只能寫在一個檔案中。
- 框架會為每個視窗建立一個 `CMyFrame` 類別的物件。請參閱[外掛程式和多個視窗 (教學)](windows)。
- 使用者選擇外掛程式時，會執行 `OnCommand`。`hwndView` 是文字檢視的視窗控制代碼。大多數的[內嵌函式](../macro/index)都需要它。
- EmEditor 中發生某些事情時，會執行 `OnEvents`。請參閱[回應事件 (教學)](events)。
- `QueryStatus` 會告訴 EmEditor 外掛程式是否可用，以及是否顯示為勾選狀態。
- `enum` 中的常數是外掛程式的名稱、圖示和其他屬性。請參閱[名稱、圖示和功能表文字 (教學)](appearance)。
- 其他函式必須存在，但內容可以是空的。

`VERIFY` 的定義很重要。如果在所有組態中都將它定義為 `_ASSERTE(f)`，在發行組建中，儲存設定的函式就不會執行任何動作。

## 建置和執行

1. 在 **建置** 功能表中，選擇 **建置方案**。Visual Studio 會建立 `MyPlugin.dll`。
2. 在 EmEditor 的 **外掛程式** 功能表中，選擇 [**自訂外掛程式**](../../cmd/tools/customize_plug_ins)。
3. 按一下 **新增**，選擇 `MyPlugin.dll`，然後按一下 **確定**。
4. 在 **外掛程式** 功能表中，選擇 **My Plug-in**。游標位置會出現文字「Hello World!」。

## 另請參閱

- [建置和偵錯 (教學)](build_debug)
- [讀取和變更文字 (教學)](text)
- [外掛程式還是巨集？](../plugin_or_macro)
- [更新舊的外掛程式 (教學)](update_plugin)
- [從巨集到外掛程式 (教學)](from_macro)
- [範例外掛程式](../samples)
- [不使用框架的外掛程式 (教學)](no_framework)
- [外掛程式參考的用語](../terms)
- [外掛程式的常見問題](../faq)
- [實用的簡短外掛程式 (教學)](recipes)
- [從命令列建置 (教學)](command_line)
- [使用 AI 撰寫外掛程式 (教學)](with_ai)
