# Editor\_DocSaveFileW

保存指定文档中的文本到另一个指定的文件中。文件名称被指定为一个 Unicode 字符串。你能直接用该内联函数或明确地发送
[EE\_SAVE\_FILEW](../message/ee_save_filew) 消息。

```cpp
BOOL Editor_DocSaveFileW( HWND hwnd, int iDoc, BOOL bReplace, LPWSTR szFileName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDoc`

指定目标文档的标签页的索引（从零开始）。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。如果指定值为 -1，当前活动文档会被设为目标文档。

`bReplace`

如果要以指定的名称保存文本，请指定 TRUE。EmEditor 保留的文件名和显示在 EmEditor 窗口上的标题也会更改。如果要保存文本的副本，请指定 FALSE。EmEditor 保留的文件名不会更改。

`szFileName`

指定一个完整的路径文件名称。如果此参数为 NULL，则会显示 **另存为** 对话框，提示用户输入文件名。

## 返回值

如果消息成功，返回值不是零。如果消息不成功，返回值是零。

## 示例

下面的示例将所有标签页的文档的副本以 `copy1.txt`、`copy2.txt` 等名称保存到 `Temp` 文件夹。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szPath[MAX_PATH], szName[40];
		GetTempPathW( _countof( szPath ), szPath );
		swprintf_s( szName, L"copy%d.txt", i + 1 );
		wcscat_s( szPath, szName );
		Editor_DocSaveFileW( hwndView, i, FALSE, szPath );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
