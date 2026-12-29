# 运行命令和宏 (教程)

插件可以运行 EmEditor 的所有命令和所有宏。 {{win}}

## 运行命令

下面的示例复制当前行，并将副本转换为大写。有关 ID，请参阅[命令 ID 列表](../cmdid/list)。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );   // the cursor moves to the copy
	Editor_ExecCommand( hwndView, EEID_SELECT_LOGICAL_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

所有命令的名称都以 `EEID_` 开头，并在 `plugin.h` 中定义。

## 检查命令是否可用

如果 **段落标记** 已关闭，下面的示例会将其打开。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

## 运行宏

如果宏已经能完成一部分工作，插件可以运行该宏。

下面的示例运行一个对文档的行进行排序的 V8 宏。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // 文本以换行符结尾
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

## 运行其他插件

下面的示例运行字数统计插件，如果找不到该插件，则显示消息。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

## 另请参阅

- [插件还是宏？](../plugin_or_macro)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [与宏和其他插件交换数据 (教程)](messages)
- [运行其他程序 (教程)](external_program)
- [一个插件中的多个命令 (教程)](several_commands)
