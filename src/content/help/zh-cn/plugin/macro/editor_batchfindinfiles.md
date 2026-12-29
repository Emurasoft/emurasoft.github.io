# Editor\_BatchFindInFiles

在指定位置的多个文件中搜索多个字符串。搜索文件列表将显示在当前窗口中。如果当前文档被修改，则会出现一条消息提示，要求将变更保存到当前文件。你能直接用该内联函数或明确地发送 [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 消息。

如果指定了 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER，则不会更改当前文档。

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

此内联函数仅在 C++ 中可用。

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pBatchArray`

指针指向 [FIND\_REPLACE\_INFO 结构](../structure/find_replace_info) 的数组。

`pBatchGrepInfo`

指定指针指向 [BATCH\_GREP\_INFO 结构](../structure/batch_grep_info)。

## 返回值

如果成功，返回 TRUE；如果用户中止或发生错误，返回 FALSE。

## 示例

下面的示例在某个文件夹的 `*.txt` 文件中一次搜索两个字符串。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aFind[] = { L"TODO", L"FIXME" };
	FIND_REPLACE_INFO aInfo[_countof( aFind )] = { 0 };
	for( int i = 0; i < _countof( aFind ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE;
		aInfo[i].pszFind = aFind[i];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.nCP = CODEPAGE_UTF8;
	Editor_BatchFindInFiles( hwndView, aInfo, &bgi );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 20.0 或之后的版本。
