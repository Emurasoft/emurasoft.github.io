# TOOLBAR\_INFO

用于 [Editor\_ToolbarOpen 内联函数](../macro/editor_toolbaropen) ( [EE\_TOOLBAR\_OPEN 消息](../message/ee_toolbar_open)) 以及与自定义工具栏相关的事件中。

```cpp
typedef struct _TOOLBAR_INFO {
	size_t cbSize;
	HWND hwndRebar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	UINT nMask;
	UINT nID;
	UINT nFlags;
	UINT fStyle;
	UINT cxMinChild;
	UINT cyMinChild;
	UINT cx;
	UINT cxIdeal;
	UINT nBand;
	WORD wPlugInCmdID;
} TOOLBAR_INFO;
```

## 成员

`cbSize`

用字节数表示该数据结构的大小。在发送 [EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) 消息之前，把这个成员设为 sizeof( TOOLBAR\_INFO )。

`hwndRebar`

在 EE\_TOOLBAR\_OPEN 消息处理器中创建工具栏时，EmEditor 会存储 rebar 窗口的句柄。

`hwndClient`

指定客户端工具栏窗口的句柄。

`pszTitle`

指定工具栏的标题字符串。

`nMask`

指定下列值的组合。

| 值 | 含义 |
| --- | --- |
| TIM\_REBAR | hwndRebar 参数有效。 |
| TIM\_CLIENT | hwndClient 参数有效。 |
| TIM\_TITLE | pszTitle 参数有效。 |
| TIM\_ID | nID 参数有效。 |
| TIM\_FLAGS | nFlags 参数有效。 |
| TIM\_STYLE | fStyle 参数有效。 |
| TIM\_MINCHILD | cxMinChild 和 cyMinChild 参数有效。 |
| TIM\_CX | cx 参数有效。 |
| TIM\_CXIDEAL | cxIdeal 参数有效。 |
| TIM\_BAND | nBand 参数有效。 |
| TIM\_PLUG\_IN\_CMD\_ID | wPlugInCmdID 参数有效。 |

`nID`

打开工具栏时，EmEditor 会将此字段设置为新工具栏的 ID。在事件中，此字段是该工具栏的 ID。

`nFlags`

[EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) 消息不使用此字段。在 EVENT\_TOOLBAR\_CLOSED 事件中，此字段包含工具栏被关闭的原因。

| 值 | 含义 |
| --- | --- |
| 0 | 工具栏被用户关闭。 |
| CLOSED\_FRAME\_WINDOW | 框架窗口被关闭。 |

`fStyle`

指定区段样式的标志。包括 RBBS\_HIDDEN 来隐藏工具栏。这个参数与 REBARBANDINFO 结构中的 fStyle 参数相同。

`cxMinChild`

用像素表示子窗口的最小宽度。这个参数与 REBARBANDINFO 结构中的 cxMinChild 参数相同。

`cyMinChild`

用像素表示子窗口的最小高度。这个参数与 REBARBANDINFO 结构中的 cyMinChild 参数相同。

`cx`

用像素表示区段长度。这个参数与 REBARBANDINFO 结构中的 cx 参数相同。

`cxIdeal`

用像素表示理想的区段宽度。这个参数与 REBARBANDINFO 结构中的 cxIdeal 参数相同。

`nBand`

要插入区段的位置的索引（从零开始）。如果你把这个参数设为 -1，rebar 控件会把新的区段添加到最后的位置。在 Version 26.5.3 及更早的版本中，如果索引大于或等于区段的数目，则插入到最后一个区段之前。

`wPlugInCmdID`

该插件的命令 ID。

## 版本

支持 EmEditor 7.00 或之后的版本。
