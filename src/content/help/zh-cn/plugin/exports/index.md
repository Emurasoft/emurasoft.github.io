# 导出函数

|     |     |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 插件已从菜单或工具栏中被选择。 |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | 查询插件的状态，命令是否被启用以及插件是否在检查状态。 |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 当一个状态被改变时，可以用 [事件](../event/index) 参数调用该函数。 |
| `UINT GetMenuTextID()` | 检索插件菜单条目文本的资源 ID。如果返回值为零，EmEditor 会发送 [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) 消息来检索该文本。 |
| `UINT GetStatusMessageID()` | 检索用 \\n 把工具栏上的提示文本与状态栏文本合并的资源 ID。如果返回值为零，EmEditor 会发送 [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) 消息来检索该文本。 |
| `UINT GetBitmapID()` | 获得显示在工具栏上的插件的位图资源 ID。 |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | 用 [插件消息](../plugin_message/index) 来检索或设置设定。 |

每个函数都必须以 `extern "C"` 和 `__stdcall` 调用约定导出。示例插件在 DEF 文件中按此顺序导出这些函数。EmEditor 按名称查找这些函数。PlugInProc 是可选的。如果缺少任何其他函数，EmEditor 会禁用该插件。有关更多插件示例的信息，请访问 EmEditor 网站的资源库。
