# Editor\_QueryString

查询与指定的命令相关联的字符串。你能直接用该内联函数或明确地发送 [EE\_QUERY\_STRING](../message/ee_query_string) 消息。

```cpp
BOOL Editor_QueryString( HWND hwnd, UINT nCmdID, LPWSTR psz, BOOL bShortTitle = FALSE );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nCmdID`

指定要检索其字符串的命令 ID。可以使用下列命令。其他命令列表，例如外部工具、最近关闭的文件、固定的文件和文件夹、收藏夹、标记以及剪贴板历史记录，也会返回它们的字符串。详细信息请访问
**[命令参考](../../cmd/index)**。

| nID | 命令名称 | 返回值 |
| --- | --- | --- |
| 4609 到 4609 + 63 | [**最近文档列表**](../../cmd/file/file_mru_file1) | 文件路径和名称 |
| 4864 到 4864 + 63 | [**要插入的最近文件列表**](../../cmd/insert/file_mru_insert1) | 文件路径和名称 |
| 4992 到 4992 + 63 | [**最近文件夹列表**](../../cmd/file/file_mru_folder1) | 文件路径和名称 |
| 5376 到 5376 + 255 | **[文档列表命令](../../cmd/window/window_menu)** | 窗口标题 |
| 5632 到 5632 + 255 | **[插件列表命令](../../cmd/tools/plug_in1)** | 插件文件名称 |
| 6656 到 6656 + 255 | [**要重新载入的编码列表命令**](../../cmd/file/file_reload_defined) | 编码名称 |
| 7680 到 7680 + 255 | [**要保存的编码列表**](../../cmd/file/file_save_defined) | 编码名称 |
| 9216 到 9216 + 1023 | **[宏列表命令](../../cmd/macros/macro1)** | 宏路径和名称 |

该表显示的是长版本。短版本是插件的名称、宏的标题或不含路径的文件名。

`bShortTitle`

指定是否在特定命令中需要字符串的简短版本。

`psz`

指定要检索字符串的缓冲区。缓冲区必须至少为 MAX\_PATH 个字符。

## 返回值

如果命令 ID 有效，返回值是非零。否则的话，返回值是零。

## 示例

下面的示例显示上次打开的文件。`EEID_FILE_MRU_FILE1` 是最近使用的文档列表中的第一个命令。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	if( Editor_QueryString( hwndView, EEID_FILE_MRU_FILE1, szPath ) && szPath[0] ){
		MessageBoxW( hwndView, szPath, L"My Plug-in", MB_OK );
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
