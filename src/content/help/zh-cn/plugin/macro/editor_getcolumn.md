# Editor\_GetColumn

在 CSV 模式中获取一列文本。你能用该内联函数或明确地发送 [EE\_GET\_COLUMN](../message/ee_get_column) 消息。

```cpp
HRESULT Editor_GetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pColumnStruct`

指针指向 [COLUMN\_STRUCT](../structure/column_struct) 结构。

## 返回值

如果成功，返回值是检索文本所需的缓冲区大小（字符数，包括终止空字符）；如果失败，返回值为负值。返回值可以大于检索文本的确切大小。在快速查看模式下，只能检索到目前为止已显示过的列；如果文本超过 67,108,864 个字符，消息也会失败。在 Version 26.5.3 及更早的版本中，对于其他列，返回的是空字符串，而不是错误。

## 示例

下面的示例显示 CSV 文档中第一列的单元格。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;   // 第一列
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_INCLUDE_NONE | USE_HGLOBAL;
	if( FAILED( Editor_GetColumn( hwndView, &cs ) ) || cs.hGlobalData == NULL )  return;

	LPCWSTR pszText = (LPCWSTR)GlobalLock( cs.hGlobalData );
	if( pszText != NULL ){
		MessageBoxW( hwndView, pszText, L"My Plug-in", MB_OK );
		GlobalUnlock( cs.hGlobalData );
	}
	GlobalFree( cs.hGlobalData );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 16.8 或之后的版本。
