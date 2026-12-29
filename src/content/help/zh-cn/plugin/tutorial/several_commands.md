# 一个插件中的多个命令 (教程)

EmEditor 为每个插件显示一个菜单项和一个工具栏按钮，用户也只能为这个菜单项分配快捷键。本页介绍如何让一个插件提供多个命令。 {{win}}

## 哪种方法最合适

| 需求 | 解决方法 |
| --- | --- |
| 用户从列表中选择命令 | 菜单，如下面的示例所示 |
| 每个命令一个按钮 | [自定义工具栏](toolbar)或[自定义分栏](custom_bar) |
| 每个命令一个快捷键 | 为每个命令编写一个简短的宏，如下面的示例所示 |
| 两个作用几乎相同的命令 | 检查按键：如果 `GetKeyState( VK_SHIFT ) < 0`，则表示用户按住了 Shift 键 |
| 互不相关的多个命令 | 为每个命令编写一个插件 |

## 示例

此插件有三个命令。用户运行插件时，会出现一个菜单。宏可以不通过菜单直接运行每个命令。

将以下行添加到类中。其中第一行用来替换返回 0 的函数 `UserMessage`。

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
bool RunCommand( HWND hwndView, int nCommand );
```

```cpp
enum {
	CMD_UPPER = 1,
	CMD_LOWER,
	CMD_DATE,
};

// 无论以哪种方式运行命令，最终都会调用此函数。
bool CMyFrame::RunCommand( HWND hwndView, int nCommand )
{
	switch( nCommand ){
	case CMD_UPPER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_UPPER ) != FALSE;
	case CMD_LOWER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_LOWER ) != FALSE;
	case CMD_DATE:
	{
		WCHAR sz[80];
		if( GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, DATE_SHORTDATE, NULL, NULL, sz, _countof( sz ), NULL ) == 0 )  return false;
		Editor_InsertW( hwndView, sz );
		return true;
	}
	}
	return false;   // 未知的命令
}

// 用户运行插件：用菜单询问要运行哪个命令。
void CMyFrame::OnCommand( HWND hwndView )
{
	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, CMD_UPPER, L"&Uppercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_LOWER, L"&Lowercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_DATE, L"Insert &Date" );
	POINT pt;
	GetCursorPos( &pt );
	const int nCommand = TrackPopupMenu( hMenu, TPM_RETURNCMD | TPM_NONOTIFY, pt.x, pt.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );
	if( nCommand != 0 )  RunCommand( hwndView, nCommand );
}

// 宏发送命令的编号。
LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	return RunCommand( hwndView, (int)wParam );
}
```

菜单出现在鼠标指针处。如果用户通常用按键运行插件，在光标位置显示菜单更合适。请参阅[询问用户 (教程)](ask_user)。

## 为每个命令分配快捷键

1. 为每个命令编写一个只有一行的宏。最后一个数字是命令的编号，此处的 1 表示转换为大写：

```javascript
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1 );
```

2. 保存宏，例如保存为 `Uppercase.jsee`，然后将其添加到 **我的宏**。请参阅[运行宏文件](../../howto/macro/macro_run)。
3. 在配置属性的 [**键盘** 页面](../../dlg/properties/keyboard/index)上为宏分配快捷键。

**我的宏** 中的宏在宏工具栏上也有按钮。

如果要共享插件，请将这些宏与插件一起提供。不要在新版本中更改命令的编号，因为用户的宏中包含这些编号。

## 另请参阅

- [与宏和其他插件交换数据 (教程)](messages)
- [运行命令和宏 (教程)](commands)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [ExecutePlugin 方法](../../macro/editor/editor_executeplugin)
