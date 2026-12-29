# 处理按键 (教程)

本页介绍插件如何在 EmEditor 之前获取按键。 {{win}}

## 插件的快捷键

要用按键运行插件，无需编写任何代码。用户可以在配置属性的 [**键盘** 页面](../../dlg/properties/keyboard/index)上分配快捷键。插件位于 **插件** 类别中。

## 更改按键的作用

EmEditor 在处理快捷键之前，会对每条消息调用 `PreTranslateMessage`。如果该函数返回 TRUE，EmEditor 就不会对该消息进行任何处理。

在下面的示例中，按 TAB 键会将光标处的缩写替换为完整的文本。如果没有缩写，则照常插入制表符。

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message != WM_KEYDOWN || pMsg->wParam != VK_TAB || pMsg->hwnd != hwndView )  return FALSE;
	if( GetKeyState( VK_CONTROL ) < 0 || GetKeyState( VK_SHIFT ) < 0 )  return FALSE;
	if( Editor_GetSelTypeEx( hwndView, FALSE ) != SEL_TYPE_NONE )  return FALSE;   // 已选择文本：TAB 会替换或缩进该文本

	struct { LPCWSTR pszShort; LPCWSTR pszLong; } const list[] = {
		{ L"btw", L"by the way" },
		{ L"brgds", L"Best regards," },
	};
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	for( const auto& i : list ){
		const size_t cch = wcslen( i.pszShort );
		if( str.length() < cch || str.compare( str.length() - cch, cch, i.pszShort ) != 0 )  continue;
		if( str.length() > cch && iswalnum( str[str.length() - cch - 1] ) )  continue;   // 另一个单词的末尾

		POINT_PTR ptStart = { pt.x - (LONG_PTR)cch, pt.y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
		Editor_InsertW( hwndView, i.pszLong );
		return TRUE;   // EmEditor 不插入制表符
	}
	return FALSE;
}
```

将以下行添加到类中，以替换返回 FALSE 的函数 `PreTranslateMessage`：

```cpp
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

函数 `GetLine` 的代码在[处理行 (教程)](lines)中。

## 规则

- 每条消息都会运行此函数，包括鼠标移动。如果不是所需的消息，请立即返回。
- 请将 `pMsg->hwnd` 与 `hwndView` 进行比较。否则，插件还会拦截用户在查找工具栏或其他分栏中键入的按键。
- 用 `GetKeyState` 检查 CTRL 键和 SHIFT 键，用消息 `WM_SYSKEYDOWN` 检查 ALT 键。
- 只有在确实处理了按键时才返回 TRUE。

如果插件在自定义分栏中有带控件的窗口，也可以在此函数中处理该窗口的按键。[自定义分栏 (教程)](custom_bar)中有示例。

## 另请参阅

- [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg)
- [响应键入的字符 (教程)](typing)
- [Editor\_KeyboardProp](../macro/editor_keyboardprop)
- [一个插件中的多个命令 (教程)](several_commands)
- [光标处的列表 (教程)](word_list)
