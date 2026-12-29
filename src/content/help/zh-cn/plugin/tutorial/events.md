# 响应事件 (教程)

当用户移动光标、更改文本或打开文件等时，EmEditor 会调用 `OnEvents`。 {{win}}

## 始终显示信息

此插件在状态栏上显示所选字符的数量。用户使用同一个命令来打开和关闭该功能。

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	if( !s_bOn )  Editor_SetStatusW( hwndView, L"" );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( s_bOn && ( nEvent & ( EVENT_SEL_CHANGED | EVENT_DOC_SEL_CHANGED ) ) ){
		const UINT_PTR nLen = Editor_GetSelLength( hwndView );
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu characters are selected.", nLen );
		Editor_SetStatusW( hwndView, sz );
	}
}
```

一次调用可以报告多个事件，因此请用 `&` 而不是 `==` 来检查每个事件。[事件](../event/index)页面列出了所有事件。

## 在保存文件之前执行操作

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_SAVING ){
		HEEDOC hDoc = (HEEDOC)lParam;
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		WCHAR sz[MAX_PATH + 40];
		swprintf_s( sz, L"Saving %s\r\n", szPath );
		Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
	}
}
```

## 应使用的事件

| 时机 | 事件 |
| --- | --- |
| 文本已更改。 | `EVENT_CHANGE` |
| 用户键入了一个字符。 | `EVENT_CHAR` |
| 光标已移动。 | `EVENT_CARET_MOVED` |
| 用户选择了其他标签页。 | `EVENT_DOC_SEL_CHANGED` |
| 文件已打开。 | `EVENT_FILE_OPENED` |
| 即将保存文件。 | `EVENT_SAVING` |
| 即将关闭标签页。 | `EVENT_DOC_CLOSE` |
| 配置已更改。 | `EVENT_CONFIG_CHANGED` |
| 窗口已创建或即将关闭。 | `EVENT_CREATE_FRAME`、`EVENT_CLOSE_FRAME` |
| EmEditor 处于空闲状态。 | `EVENT_IDLE` |

## 让编辑器保持快速

用户每次按键时都会发生 `EVENT_CHANGE` 和 `EVENT_CARET_MOVED`。请只在其中执行少量工作。如果工作需要更长时间，请设置一个标志，并在发生 `EVENT_IDLE` 时执行该工作。有关示例，请参阅[自定义分栏 (教程)](custom_bar)。

框架本身会使用 `EVENT_CREATE` 和 `EVENT_CLOSE`，因此你的类不会收到这些事件。请使用 `EVENT_CREATE_FRAME` 和 `EVENT_CLOSE_FRAME`。

## 另请参阅

- [事件](../event/index)
- [Editor\_GetSelLength](../macro/editor_getsellength)
- [响应键入的字符 (教程)](typing)
- [处理按键 (教程)](keys)
- [编写可靠的插件 (教程)](reliable)
- [事件的顺序 (教程)](event_order)
- [计时器和延迟执行 (教程)](timer)
