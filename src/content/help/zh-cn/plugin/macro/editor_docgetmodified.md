# Editor\_DocGetModified

检索指定文档的文本的修改状态。你能直接用该内联函数或明确地发送 [EE\_GET\_MODIFIED](../message/ee_get_modified) 消息。

```cpp
BOOL Editor_DocGetModified( HWND hwnd, int iDoc );
BOOL Editor_DocGetModified( HWND hwnd, HEEDOC hDoc );
```

带有 `hDoc` 的重载仅在 C++ 中可用。

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDoc`

指定目标文档的标签页的索引（从零开始）。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。如果指定值为 -1，当前活动文档会被设为目标文档。

`hDoc`

指定目标文档的句柄。如果指定 NULL，则当前的活动文档将成为目标。

## 返回值

如果文本被修改，返回值是 TRUE。如果文本没有被修改，返回值是 FALSE。

## 示例

下面的示例显示已修改的文档的数量。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int nModified = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		if( Editor_DocGetModified( hwndView, hDoc ) )  nModified++;
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d of %d documents are modified.", nModified, nDocs );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
