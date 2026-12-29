# Editor\_GetDroppedFile

检索最近拖放的文件。你能直接用该内联函数或明确地发送 [EE\_GET\_DROPPED\_FILE](../message/ee_get_dropped_file)
消息。

```cpp
UINT Editor_GetDroppedFile( HWND hwnd, int nIndex, LPWSTR pszBuf );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nIndex`

指定拖放文件的索引。应指定从 0 开始的索引。如果指定 -1，那拖放文件的总数会被返回。

`pszBuf`

指定接收拖放文件名称的一个缓冲区。缓冲区大小必须至少是 MAX\_PATH 个字符。如果在 nIndex 中指定 -1，这个参数可以为空 (NULL)。

## 返回值

如果指定索引的拖放文件存在，返回值为非零值。如果在 nIndex 中指定 -1，返回值是拖放文件的总数。

## 示例

下面的示例插入拖放到窗口中的文件的路径。`UseDroppedFiles` 返回 TRUE，因此 EmEditor 不会打开这些文件。如果没有该函数，EmEditor 会在事件到达之前打开这些文件，路径就会插入到最后打开的文件中。请参阅[处理拖放的文件 (教程)](../tutorial/dropped_files)。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_DROPPED ){
		const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
		for( UINT i = 0; i < nCount; i++ ){
			WCHAR szPath[MAX_PATH] = { 0 };
			Editor_GetDroppedFile( hwndView, i, szPath );
			Editor_InsertW( hwndView, szPath );
			Editor_InsertW( hwndView, L"\r\n" );
		}
	}
}

BOOL CMyFrame::UseDroppedFiles( HWND /*hwndView*/ )
{
	return TRUE;
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 8.00 或之后的版本。
