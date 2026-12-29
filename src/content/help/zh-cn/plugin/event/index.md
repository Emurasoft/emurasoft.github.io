# 事件

有关示例，请参阅[响应事件 (教程)](../tutorial/events)、[事件的顺序 (教程)](../tutorial/event_order)。

| 事件 | 说明 |
| --- | --- |
| EVENT\_CARET\_MOVED | 光标位置已移动。 |
| EVENT\_CHANGE | 文本已更改。 |
| EVENT\_CHAR | 已插入一个字符。LOWORD(lParam) 表示插入的 Unicode 字符代码。按 Enter 键 (10) 时也会调用这个事件，但按 Backspace 键、Delete 键或粘贴文本时不会调用。 |
| EVENT\_CLOSE | EmEditor 继续运行期间，在插件被卸载之前调用，例如用户移除或卸载插件时，或者重新加载插件时。插件应释放资源，使 DLL 文件可以被删除。[OnEvents 函数](../exports/index)的第一个参数 hwnd 通常是 NULL，但也可能是视图的窗口句柄。关闭 EmEditor 时不会发送此事件，因此请在收到 EVENT\_CLOSE\_FRAME 时保存插件的数据。 |
| EVENT\_CLOSE\_FRAME | 当 EmEditor 框架窗口正在关闭时被调用。使用[框架](../framework/index)时，如果在 EmEditor 继续运行的情况下移除插件，也会收到此事件，此时 hwndView 为 NULL（支持 EmEditor 5.00 或之后的版本）。 |
| EVENT\_CONFIG\_CHANGED | 当前配置的属性已更改。新建文档时，以及切换到使用其他配置的文档时，也会调用此事件。打开文件或切换到使用相同配置的文档时，通常不会调用此事件，因此请使用 EVENT\_FILE\_OPENED 和 EVENT\_DOC\_SEL\_CHANGED 来检测这些操作。 |
| EVENT\_CREATE | 在启动 EmEditor 或加载插件后立即被调用。LOWORD(lParam) 表示该插件本身的命令 ID。 |
| EVENT\_CREATE\_FRAME | 当新建 EmEditor 框架窗口时被调用。启用或禁用标签页时，以及重新加载插件后，也会对每个打开的框架窗口调用这个事件。LOWORD(lParam) 表示该插件本身的命令 ID（支持 EmEditor 5.00 或之后的版本）。 |
| EVENT\_CUSTOM\_BAR\_CLOSED | 当自定义分栏已关闭时被调用。关闭自定义分栏时，EmEditor 会对客户端窗口调用 DestroyWindow()。lParam 表示指向 [CUSTOM\_BAR\_CLOSE\_INFO 结构](../structure/custom_bar_close_info) 的指针。这个事件会发送给所有插件，EmEditor 自身的自定义分栏也会触发它，因此请将 nID 成员与你的自定义分栏的 ID 进行比较（支持 EmEditor 6.00 或之后的版本）。 |
| EVENT\_CUSTOM\_BAR\_CLOSING | 当自定义分栏正在关闭时被调用。lParam 表示指向 [CUSTOM\_BAR\_CLOSE\_INFO 结构](../structure/custom_bar_close_info) 的指针。这个事件会发送给所有插件，EmEditor 自身的自定义分栏也会触发它，因此请将 nID 成员与你的自定义分栏的 ID 进行比较（支持 EmEditor 6.00 或之后的版本）。 |
| EVENT\_DOC\_CLOSE | 当文档即将关闭时被调用。lParam 表示正在关闭的文档的句柄 (HEEDOC)（支持 EmEditor 5.00 或之后的版本）。 |
| EVENT\_DOC\_SEL\_CHANGED | 当活动文档切换为另一个文档时被调用（支持 EmEditor 5.00 或之后的版本）。 |
| EVENT\_DROPPED | 文件已被拖放到 EmEditor 框架窗口中（支持 EmEditor 8.00 或之后的版本）。 |
| EVENT\_FILE\_OPENED | 文件已打开。 |
| EVENT\_HISTORY | 每次更改文本时被调用。全部替换时不会调用这个事件，每次撤消或重做时最多调用一次。排序和删除重复行时，以及在快速查看模式下，也不会调用。lParam 表示指向 [HISTORY\_INFO 结构](../structure/history_info) 的指针（支持 EmEditor 9.00 或之后的版本）。 |
| EVENT\_IDLE | 空闲时被调用（支持 EmEditor 6.00 或之后的版本）。 |
| EVENT\_KILL\_FOCUS | 已失去焦点。 |
| EVENT\_MODIFIED | 修改状态已改变。 |
| EVENT\_SAVING | 文档即将被保存。lParam 表示正在保存的文档的句柄 (HEEDOC)，该文档可能不是活动文档。如果保存的是文档的副本，或者文档处于快速查看模式，则不会发送此事件（支持 EmEditor 8.00 或之后的版本）。 |
| EVENT\_SCROLL | 滚动条位置已更改。 |
| EVENT\_SEL\_CHANGED | 文本的选区已更改。 |
| EVENT\_SET\_FOCUS | 已获得焦点。 |
| EVENT\_TAB\_MOVED | 当标签页已移动时被调用（支持 EmEditor 5.00 或之后的版本）。 |
| EVENT\_TEMP\_SAVING | 当用户即将保存临时文档时被调用。插件负责保存文件。临时文档正在关闭时也会调用这个事件，此时 nFlags 成员为 TEMP\_INFO\_QUIT，并且没有要保存的文本。lParam 表示指向 [TEMP\_INFO 结构](../structure/temp_info) 的指针。这个事件会发送给所有插件，因此请将 nID 成员与你的临时文档的 ID 进行比较（支持 EmEditor 9.00 或之后的版本）。 |
| EVENT\_TOOLBAR\_CLOSED | 当自定义工具栏已关闭时被调用。与 EVENT\_CUSTOM\_BAR\_CLOSED 不同，EmEditor 不会销毁客户端窗口。lParam 表示指向 [TOOLBAR\_INFO 结构](../structure/toolbar_info) 的指针。这个事件只发送给打开该工具栏的插件（支持 EmEditor 7.00 或之后的版本）。 |
| EVENT\_TOOLBAR\_SHOW | 当自定义工具栏被隐藏或显示时（即切换 RBBS\_HIDDEN 样式时）被调用。lParam 表示指向 [TOOLBAR\_INFO 结构](../structure/toolbar_info) 的指针。这个事件会发送给所有插件，因此请将 nID 成员与你的工具栏的 ID 进行比较（支持 EmEditor 7.00 或之后的版本）。 |
| EVENT\_UI\_CHANGED | 当 UI 变更时被调用。lParam 为下列值之一：UI\_CHANGED\_LANGUAGE (1)、UI\_CHANGED\_TOOLBARS (2) 或 UI\_CHANGED\_DPI (3)。由于 UI\_CHANGED\_DPI 等于 UI\_CHANGED\_LANGUAGE \| UI\_CHANGED\_TOOLBARS，请将 lParam 与各个值进行比较，而不是测试位。此事件在 13.00 版本之前名为 EVENT\_LANGUAGE。 |

通过 [OnEvents](../exports/index) 函数，这些事件被用作 nEvent 参数。一次调用中可能组合了多个事件，因此请将每个事件作为位标志进行测试，例如 `if( nEvent & EVENT_CHANGE )`。

当插件正在处理事件时，由其自身操作引起的大多数事件不会被发送。EVENT\_CHAR 以及自定义分栏、自定义工具栏和临时文档的事件等除外。

这些常数在头文件 (plugin.h) 中被定义。
