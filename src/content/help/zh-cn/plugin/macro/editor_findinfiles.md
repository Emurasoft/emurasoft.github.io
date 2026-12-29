# Editor\_FindInFiles

在指定的多个文件中搜索一个 Unicode 字符串。被搜索的文件列表会显示在当前窗口中。如果当前文档被更改了，会出现一条提示消息询问你是否要保存变更到当前文件中。你能直接用该内联函数或明确地发送
[EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 消息。

如果指定了 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER，则不会更改当前文档。

```cpp
BOOL Editor_FindInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
```

此内联函数仅在 C++ 中可用。

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pGrepInfo`

指定一个指针指向 [GREP\_INFO\_EX 结构](../structure/grep_info_ex)。

## 返回值

如果成功，返回 TRUE；如果用户中止或发生错误，返回 FALSE。

## 示例

下面的示例在某个文件夹的 `*.txt` 文件中搜索 `TODO`，并在当前窗口中显示结果，取代当前文档。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_CASE | FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	gi.pszFind = L"TODO";
	gi.pszPath = L"C:\\Projects\\*.txt";
	Editor_FindInFiles( hwndView, &gi );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 15.7 或之后的版本。
