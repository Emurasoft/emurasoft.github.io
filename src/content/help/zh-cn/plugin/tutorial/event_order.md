# 事件的顺序 (教程)

用户执行一项操作时，EmEditor 往往会发送多个事件。本页介绍会发生哪些事件，以及这些事件的顺序。 {{win}}

## 各项操作对应的事件

下表列出 EmEditor 26.5 发送的事件。加号表示这些事件在同一次调用中一起发送，箭头表示它们在不同的调用中依次发送。

| 用户的操作 | 事件 |
| --- | --- |
| 启动 EmEditor 并打开文件 | EVENT\_CREATE\_FRAME → EVENT\_SET\_FOCUS → EVENT\_FILE\_OPENED → EVENT\_DOC\_SEL\_CHANGED |
| 键入一个字符，或按 Enter 键 | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE → EVENT\_CHAR |
| 按 Backspace 键，或执行撤消或重做 | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE |
| 第一次更改文本 | 与上面相同的事件，并且在发送 EVENT\_CHANGE 的调用中还包含 EVENT\_MODIFIED |
| 移动光标 | EVENT\_CARET\_MOVED，如果文本滚动，还有 EVENT\_SCROLL |
| 选择文本 | EVENT\_CARET\_MOVED → EVENT\_SEL\_CHANGED |
| 对行进行排序，或删除重复行 | EVENT\_CHANGE |
| 保存文件 | EVENT\_SAVING → EVENT\_MODIFIED + EVENT\_CHANGE |
| 重新加载文件 | EVENT\_FILE\_OPENED → EVENT\_CHANGE |
| 新建文档 | EVENT\_DOC\_SEL\_CHANGED → EVENT\_CONFIG\_CHANGED |
| 选择其他标签页 | EVENT\_DOC\_SEL\_CHANGED，如果另一个文档使用不同的配置，随后还有 EVENT\_CONFIG\_CHANGED |
| 关闭标签页 | EVENT\_DOC\_CLOSE → EVENT\_DOC\_SEL\_CHANGED |
| 关闭 EmEditor | EVENT\_DOC\_CLOSE → EVENT\_CLOSE\_FRAME |

请不要依赖每一个细节。其他版本可能会以不同的方式组合事件，而且一个命令可能会多次发送 EVENT\_SEL\_CHANGED 或 EVENT\_CARET\_MOVED。

## 编写插件时的注意事项

- 发生 EVENT\_CHANGE 或 EVENT\_CHAR 时，文档已经包含新的文本。
- 保存文件时也会发生 EVENT\_CHANGE。此时文本可能与之前相同。
- 即使没有选择任何内容，也可能发生 EVENT\_SEL\_CHANGED。使用选区之前，请先读取它。
- 按 Backspace 键、Delete 键或粘贴文本时，不会发生 EVENT\_CHAR。要检测所有更改，请使用 EVENT\_CHANGE。
- 全部替换、排序以及其他一次更改许多行的命令不会引发 EVENT\_HISTORY。
- 关闭 EmEditor 时不会发生 EVENT\_CLOSE，框架也不会将此事件传递给您的类。请在发生 EVENT\_CLOSE\_FRAME 时保存数据。

## 自己查看事件

此插件将事件写入临时文件夹中的文件 `events.txt`。请执行一项操作，然后打开该文件。

```cpp
static void WriteLog( LPCWSTR pszText )
{
	WCHAR szPath[MAX_PATH];
	if( ExpandEnvironmentStringsW( L"%TEMP%\\events.txt", szPath, _countof( szPath ) ) == 0 )  return;
	FILE* fp = NULL;
	if( _wfopen_s( &fp, szPath, L"a, ccs=UTF-8" ) != 0 || fp == NULL )  return;
	fputws( pszText, fp );
	fclose( fp );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	static const struct { UINT nEvent; LPCWSTR pszName; } aEvents[] = {
		{ EVENT_CREATE_FRAME, L"CREATE_FRAME" }, { EVENT_CLOSE_FRAME, L"CLOSE_FRAME" },
		{ EVENT_FILE_OPENED, L"FILE_OPENED" }, { EVENT_DOC_SEL_CHANGED, L"DOC_SEL_CHANGED" },
		{ EVENT_DOC_CLOSE, L"DOC_CLOSE" }, { EVENT_CONFIG_CHANGED, L"CONFIG_CHANGED" },
		{ EVENT_SAVING, L"SAVING" }, { EVENT_MODIFIED, L"MODIFIED" },
		{ EVENT_CHANGE, L"CHANGE" }, { EVENT_CHAR, L"CHAR" }, { EVENT_HISTORY, L"HISTORY" },
		{ EVENT_SEL_CHANGED, L"SEL_CHANGED" }, { EVENT_CARET_MOVED, L"CARET_MOVED" },
		{ EVENT_SCROLL, L"SCROLL" }, { EVENT_SET_FOCUS, L"SET_FOCUS" }, { EVENT_KILL_FOCUS, L"KILL_FOCUS" },
	};
	std::wstring str;
	for( const auto& e : aEvents ){
		if( nEvent & e.nEvent )  str += std::wstring( e.pszName ) + L" ";
	}
	if( str.empty() )  return;   // 例如 EVENT_IDLE
	WCHAR sz[40];
	swprintf_s( sz, L"lParam=%IX\n", (UINT_PTR)lParam );
	WriteLog( ( str + sz ).c_str() );
}
```

## 另请参阅

- [响应事件 (教程)](events)
- [事件](../event/index)
- [编写可靠的插件 (教程)](reliable)
