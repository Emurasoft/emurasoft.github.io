# Editor\_BatchReplaceInFiles

在指定位置替换多个文件中的多个字符串。你能直接用该内联函数或明确地发送 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 消息。

```cpp
BOOL Editor_BatchReplaceInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pGrepInfo );
```

仅当在包含 plugin.h 之前定义了 `EE_STRICT` 时，此内联函数才可用。

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pBatchArray`

指针指向 [FIND\_REPLACE\_INFO 结构](../structure/find_replace_info) 的数组。

`pGrepInfo`

指定指针指向 [BATCH\_GREP\_INFO 结构](../structure/batch_grep_info)。

## 返回值

如果用户中止，返回 FALSE，否则返回 TRUE。

## 示例

下面的示例在某个文件夹的 `*.txt` 文件中替换两个单词。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aPairs[][2] = { { L"colour", L"color" }, { L"grey", L"gray" } };
	FIND_REPLACE_INFO aInfo[_countof( aPairs )] = { 0 };
	for( int i = 0; i < _countof( aPairs ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE | FLAG_FIND_ONLY_WORD;
		aInfo[i].pszFind = aPairs[i][0];
		aInfo[i].pszReplace = aPairs[i][1];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.pszBackupPath = L"C:\\Projects\\Backup";
	bgi.nCP = CODEPAGE_UTF8;
	if( Editor_BatchReplaceInFiles( hwndView, aInfo, &bgi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", bgi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 20.0 或之后的版本。
