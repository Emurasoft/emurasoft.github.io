# 框架函数

[插件库](https://github.com/Emurasoft/emeditor-plugin-library)的头文件 `etlframe.h` 包含类模板 `CETLFrame` 和一些函数。你的类派生自 `CETLFrame`。 {{win}}

## 包含头文件之前

| 名称 | 含义 |
| --- | --- |
| `ETL_FRAME_CLASS_NAME` | 你的类的名称。必须定义。 |
| `VERIFY(f)` | 在发布版本中也必须计算 `f`。必须定义。 |
| `EE_EXTERN_ONLY` | 如果在多个 `.cpp` 文件中包含该头文件，请在除一个文件以外的所有文件中定义它。 |

请在一个 `.cpp` 文件中写上 `_ETL_IMPLEMENT`。它会生成用于创建和删除你的类的对象的函数。

## 你的类必须具有的函数

| 函数 | 调用的时机 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 用户运行插件时。 |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 发生一个或多个[事件](../event/index)时。EVENT\_CREATE 和 EVENT\_CLOSE 不会传递到这里。请使用 EVENT\_CREATE\_FRAME 和 EVENT\_CLOSE\_FRAME。 |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | EmEditor 绘制菜单或工具栏时。 |
| `BOOL QueryProperties( HWND hDlg )` | [EP\_QUERY\_PROPERTIES](../plugin_message/ep_query_properties)：如果有用于设置的对话框，请返回 TRUE。 |
| `BOOL SetProperties( HWND hDlg )` | [EP\_SET\_PROPERTIES](../plugin_message/ep_set_properties)：请显示该对话框。 |
| `BOOL QueryUninstall( HWND hDlg )` | [EP\_QUERY\_UNINSTALL](../plugin_message/ep_query_uninstall) |
| `BOOL SetUninstall( HWND hDlg, LPWSTR pszCommand, LPWSTR pszParam )` | [EP\_SET\_UNINSTALL](../plugin_message/ep_set_uninstall) |
| `BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg )` | [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg)：如果处理了按键，请返回 TRUE。 |
| `BOOL UseDroppedFiles( HWND hwndView )` | [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files) |
| `BOOL DisableAutoComplete( HWND hwndView )` | [EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete) |
| `LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )` | [EP\_USER\_MSG](../plugin_message/ep_user_msg) |

你的类还可以包含函数 `LRESULT SyncNow( HWND hwnd, UINT nFlags )`。EmEditor 通过 [EP\_SYNC\_NOW](../plugin_message/ep_sync_now) 调用它。如果类中没有该函数，框架会返回 0。

该类还必须具有[所需的成员变量](../member_variables/index)中的常数。

## CETLFrame 的成员

| 成员 | 说明 |
| --- | --- |
| `HWND m_hWnd` | 对象所属的 EmEditor 窗口（框架窗口）的句柄。 |
| `int GetProfileInt( LPCWSTR lpszEntry, int nDefault )` | 从插件的设置中读取数字。 |
| `void GetProfileString( LPCWSTR lpszEntry, LPWSTR lpszBuf, DWORD cchBufSize, LPCWSTR lpszDefault )` | 读取字符串。 |
| `DWORD GetProfileBinary( LPCWSTR lpszEntry, LPBYTE lpBuf, DWORD cbBufSize )` | 读取数据，例如结构。返回字节数或 0。 |
| `void WriteProfileInt( LPCWSTR lpszEntry, int nValue )` | 保存数字。 |
| `void WriteProfileString( LPCWSTR lpszEntry, LPCWSTR lpszValue )` | 保存字符串。 |
| `void WriteProfileBinary( LPCWSTR lpszEntry, const LPBYTE lpBuf, DWORD cbBufSize, bool bVariableSize )` | 保存数据。如果大小可以改变，`bVariableSize` 为 true。 |
| `void EraseEntry( LPCWSTR lpszEntry )` | 删除一个值。 |
| `void EraseProfile()` | 删除插件的所有设置。 |

## 函数

| 函数 | 说明 |
| --- | --- |
| `CETLFrameX* GetFrame( HWND hwnd )` | 返回与视图、框架窗口、分栏或对话框对应的对象。如果没有对象，则返回 NULL。`GetFrameFromView` 和 `GetFrameFromDlg` 的作用相同。 |
| `CETLFrameX* GetFrameFromFrame( HWND hwndFrame )` | 返回与框架窗口的句柄对应的对象。 |
| `HINSTANCE EEGetInstanceHandle()` | 返回插件的实例句柄。 |
| `HINSTANCE EEGetLocaleInstanceHandle()` | 返回包含文本的 DLL 的实例句柄。该句柄取决于 `_USE_LOC_DLL`。 |
| `WORD EEGetCmdID()` | 返回插件的命令 ID。 |
| `BOOL GetModuleFile( LPWSTR szFileName )` | 返回插件的文件名，不包括文件夹和扩展名。缓冲区必须能容纳 MAX\_PATH 个字符。 |
| `void GetModuleFilePath( LPCWSTR szFile, LPWSTR szPath )` | 返回插件文件夹中文件 `szFile` 的完整路径。缓冲区必须能容纳 MAX\_PATH 个字符。 |

`GetFrame` 返回指向基类的指针。请用 `static_cast<CMyFrame*>( GetFrame( hwnd ) )` 进行转换。

## 另请参阅

- [你的第一个插件 (教程)](../tutorial/first_plugin)
- [保存设置 (教程)](../tutorial/settings)
- [插件和多个窗口 (教程)](../tutorial/windows)
- [不使用框架的插件 (教程)](../tutorial/no_framework)
