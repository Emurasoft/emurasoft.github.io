# 导出函数

| 函数 | 说明 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 当从菜单、工具栏、键盘快捷键或宏（[`ExecutePlugin` 方法](../../macro/editor/editor_executeplugin)）运行插件时被调用。 |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | 查询插件的状态。如果命令可用，则返回 TRUE；如果要将命令显示为选中状态，则将 `*pbChecked` 设置为 TRUE。 |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 当状态改变时被调用。`nEvent` 是一个或多个 [事件](../event/index) 的组合，因此请将每个事件作为位标志来检查。对于 EVENT\_CLOSE，`hwndView` 通常为 NULL。 |
| `UINT GetMenuTextID()` | 检索插件菜单条目文本的资源 ID。如果返回值为零，EmEditor 会发送 [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) 消息来检索该文本。 |
| `UINT GetStatusMessageID()` | 检索用 \\n 连接状态栏文本和工具栏提示文本的字符串的资源 ID。如果返回值为零，EmEditor 会发送 [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) 消息来检索该文本。 |
| `UINT GetBitmapID()` | 检索显示在工具栏上的插件的位图资源 ID。EmEditor 会先发送 [EP\_GET\_BITMAP](../plugin_message/ep_get_bitmap) 消息，仅当结果为零或插件没有导出 PlugInProc 时才调用该函数。 |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | 接收用于检索或更改设置的 [插件消息](../plugin_message/index)。 |

每个函数都必须以 `extern "C"` 和 `__stdcall` 调用约定导出。示例插件在 DEF 文件中按此顺序导出这些函数。EmEditor 按名称查找这些函数。

PlugInProc 是可选的。如果缺少 OnEvents，EmEditor 不会加载该插件。如果缺少任何其他函数，EmEditor 会加载该插件，但在首次需要该函数时会禁用该插件。

详情请参考 [GitHub 上的示例插件](https://github.com/Emurasoft)。

有关不使用框架的简单示例，请参阅[不使用框架的插件 (教程)](../tutorial/no_framework)。
