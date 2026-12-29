# 响应键入的字符 (教程)

插件可以在用户键入时作出反应，例如更正或补全单词。 {{win}}

## 替换用户键入的内容

`EVENT_CHAR` 在插入字符之后发生。`lParam` 的低位字就是该字符。

下面的示例将 `(c)` 替换为 `©`。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHAR ) || LOWORD( lParam ) != L')' )  return;

	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // 光标位于新字符之后
	const std::wstring str = GetLine( hwndView, pt.y );
	if( pt.x < 3 || str.compare( pt.x - 3, 3, L"(c)" ) != 0 )  return;

	POINT_PTR ptStart = { pt.x - 3, pt.y };
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE 会选择文本
	Editor_InsertW( hwndView, L"\u00a9" );
}
```

函数 `GetLine` 的代码在[处理行 (教程)](lines)中。请先检查字符，只有在它是所需的字符时才读取文本。这样，插件就不会使键入变慢。

## 了解更改的内容

`EVENT_CHANGE` 只表示文本已更改。`EVENT_HISTORY` 还会说明插入或删除了什么内容，以及更改的位置。

下面的示例将每次更改写入 **输出** 栏。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_HISTORY ) )  return;

	const HISTORY_INFO* pInfo = (const HISTORY_INFO*)lParam;
	std::wstring str;
	switch( pInfo->nFlags & HISTORY_TYPE_MASK ){
	case HISTORY_INSERT_CHAR:
		str = L"typed a character";
		break;
	case HISTORY_INSERT_STRING:
		str = L"inserted a text";
		break;
	case HISTORY_BACK_SPACE:
	case HISTORY_DELETE_CHAR:
		str = L"deleted a character: ";
		str += (WCHAR)pInfo->nChar;
		break;
	case HISTORY_DELETE_STRING:
		str = L"deleted a text: ";
		if( pInfo->pszString != NULL )  str += pInfo->pszString;
		break;
	default:
		return;
	}
	if( pInfo->nFlags & HISTORY_INSIDE_UNDO )  str += L" (Undo)";
	str += L"\r\n";
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT );
}
```

[HISTORY\_INFO](../structure/history_info) 说明了所有成员。全部替换不会引发该事件。其他命令可能会非常频繁地引发该事件，因此请只执行少量工作。

## 关闭括号的自动插入

用户键入左括号时，EmEditor 可以自动插入右括号。如果你的插件自己执行此操作，请让 `DisableAutoComplete` 返回 TRUE。[EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete) 中有示例。

## 另请参阅

- [处理按键 (教程)](keys)
- [响应事件 (教程)](events)
- [事件](../event/index)
- [事件的顺序 (教程)](event_order)
- [光标处的列表 (教程)](word_list)
