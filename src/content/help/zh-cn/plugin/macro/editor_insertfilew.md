# Editor\_InsertFileW

在光标处插入指定文件内容。文件名用一个 Unicode 字符串指定。你能直接用该内联函数或明确地发送
[EE\_INSERT\_FILEW 消息](../message/ee_insert_filew)。

如果选择了文本，文件的内容会替换选区。

```cpp
BOOL Editor_InsertFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR
szFileName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`plfi`

指针指向一个 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 结构。如果该参数为空，Editor\_InsertFileW 会以当前配置的编码插入文件。

`szFileName`

指定一个完整路径的文件名称。如果指定了一个不存在的文件，Editor\_InsertFileW 会失败。

## 返回值

如果文件不存在，返回值是零。否则，即使 EmEditor 无法读取该文件，返回值通常也不是零。

## 示例

下面的示例将文件的文本插入到文档的光标处。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	ExpandEnvironmentStringsW( L"%APPDATA%\\signature.txt", szPath, _countof( szPath ) );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	if( !Editor_InsertFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be inserted.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
