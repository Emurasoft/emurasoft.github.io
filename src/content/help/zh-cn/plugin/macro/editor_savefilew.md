# Editor\_SaveFileW

保存文本到一个指定的文件中。文件名称被指定为一个 Unicode 字符串。你能直接用该内联函数或明确地发送
[EE\_SAVE\_FILEW](../message/ee_save_filew) 消息。

```cpp
BOOL Editor_SaveFileW( HWND hwnd, BOOL bReplace, LPWSTR szFileName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bReplace`

如果要以指定的名称保存文本，请指定 TRUE。EmEditor 保留的文件名和显示在 EmEditor 窗口上的标题也会更改。如果要保存文本的副本，请指定 FALSE。EmEditor 保留的文件名不会更改。

`szFileName`

指定一个完整的路径文件名称。如果此参数为 NULL，则会显示 **另存为** 对话框，提示用户输入文件名。

## 返回值

如果消息成功，返回值不是零。如果消息不成功，返回值是零。

## 示例

下面的示例将文档的副本保存到 `Temp` 文件夹。文档的名称保持不变。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetTempPathW( _countof( szPath ), szPath );
	wcscat_s( szPath, L"copy.txt" );   // GetTempPathW() 会在末尾添加反斜杠
	if( !Editor_SaveFileW( hwndView, FALSE, szPath ) ){
		MessageBoxW( hwndView, L"The copy could not be saved.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
