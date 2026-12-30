# Editor\_GetCell

在指定的单元格内检索 Unicode 文本。你能用该内联函数或明确地发送
[EE\_GET\_CELL](../message/ee_get_cell) 消息。

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pGetCellInfo`

指针指向 [GET\_CELL\_INFO](../structure/get_cell_info) 结构。

`szString`

指针指向要接收文本的缓冲区。

## 返回值

无论 _pGetCellInfo->cch_ 是否为零，返回值都是一个缓冲区能接收文本的必需的大小，以字符为单位。如果 _pGetCellInfo->iColumn_ 是 -1，返回值是列数；如果文档不在 CSV 模式下，则为 0。如果该行或该列不存在，返回值是 0。在快速查看模式下，只计算到目前为止已显示过的列，并且无法检索其他列。如果缓冲区太小，文本会被截断。在 Version 26.5.3 及更早的版本中，如果指定了 CELL\_INCLUDE\_QUOTES 或 CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER，此时文本为空。

## 示例

下面的示例显示 CSV 文档中第二行第三列的单元格的文本。行号和列号从 0 开始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.yLine = 1;
	gci.iColumn = 2;
	gci.cch = Editor_GetCell( hwndView, &gci, NULL );   // 缓冲区的大小
	if( gci.cch == 0 )  return;   // 该单元格不存在
	std::vector<WCHAR> buf( gci.cch );
	Editor_GetCell( hwndView, &gci, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 14.7 或之后的版本。
