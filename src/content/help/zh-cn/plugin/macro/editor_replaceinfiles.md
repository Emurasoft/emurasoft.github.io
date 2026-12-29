# Editor\_ReplaceInFiles

在指定的多个文件中替换一个 Unicode 字符串。你能直接用该内联函数或明确地发送 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 消息。

```cpp
BOOL Editor_ReplaceInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
```

仅当在包含 plugin.h 之前定义了 `EE_STRICT` 时，此内联函数才可用。

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pGrepInfo`

指定一个指针指向 [GREP\_INFO\_EX 结构](../structure/grep_info_ex)。

## 返回值

返回 FALSE 如果用户终止，或 TRUE 如果没有终止。

## 示例

下面的示例在某个文件夹的 `*.txt` 文件中将 `2025` 替换为 `2026`。原始文件会复制到备份文件夹，该文件夹必须已存在。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	gi.pszFind = L"2025";
	gi.pszReplace = L"2026";
	gi.pszPath = L"C:\\Projects\\*.txt";
	gi.pszBackupPath = L"C:\\Projects\\Backup";
	if( Editor_ReplaceInFiles( hwndView, &gi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", gi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 15.7 或之后的版本。
