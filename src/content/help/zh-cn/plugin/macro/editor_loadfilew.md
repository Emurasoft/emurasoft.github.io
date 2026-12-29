# Editor\_LoadFileW

把一个指定文件载入到 EmEditor 中。文件名称由一个 Unicode 字符串指定。你能直接用该内联函数或明确地发送
[EE\_LOAD\_FILEW](../message/ee_load_filew) 消息。

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* plfi, LPCWSTR szFileName
);
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`plfi`

指针指向一个 [LOAD\_FILE\_INFO\_EX 或 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 结构。使用 LOAD\_FILE\_INFO\_EX\_V2 来指定初始光标位置。如果该参数为空 (NULL)，Editor\_LoadFileW 会通过属性中预设的方式打开一个文件。

`szFileName`

指定一个完整路径文件名称。如果指定了一个不存在的文件，Editor\_LoadFileW 会失败。

## 返回值

如果文件成功打开，返回值就不是零。如果文件无法打开，返回值是零。

## 示例

下面的示例以 UTF-8 打开 Windows 的 `hosts` 文件，并检测编码。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetSystemDirectoryW( szPath, _countof( szPath ) );
	wcscat_s( szPath, L"\\drivers\\etc\\hosts" );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	lfi.nFlags = LFI_ALLOW_NEW_WINDOW;   // 必要时在新标签页或新窗口中打开文件
	if( !Editor_LoadFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be opened.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
