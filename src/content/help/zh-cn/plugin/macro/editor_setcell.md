# Editor\_SetCell

在指定的单元格中设置文本。你能用该内联函数或明确地发送
[EE\_SET\_CELL](../message/ee_set_cell) 消息。

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pCellInfo`

指针指向 [GET\_CELL\_INFO](../structure/get_cell_info) 结构。

`szString`

指定要设置的字符串。

## 返回值

如果成功，返回值为零或正数值，如果失败，返回负数值。

在快速查看模式下，除非启用了编辑，否则返回值为 E\_NOTIMPL。

## 示例

下面的示例将当前日期写入第二行的第一个单元格。如有必要，EmEditor 会添加引号。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szDate[80];
	GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, 0, NULL, L"yyyy-MM-dd", szDate, _countof( szDate ), NULL );
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_AUTO_QUOTE;
	gci.yLine = 1;
	gci.iColumn = 0;
	Editor_SetCell( hwndView, &gci, szDate );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 16.7 或之后的版本。
