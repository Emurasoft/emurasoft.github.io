# Editor\_SetColumn

在 CSV 模式中设置一列文本。你能用该内联函数或明确地发送
[EE\_SET\_COLUMN](../message/ee_set_column) 消息。

```cpp
HRESULT Editor_SetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pColumnStruct`

指针指向 [COLUMN\_STRUCT](../structure/column_struct) 结构。

## 返回值

如果成功，返回值为零或正数值，如果失败，返回负数值。

在快速查看模式下，除非启用了编辑，否则返回值为 E\_NOTIMPL。

## 示例

下面的示例在 CSV 文档的第一列之前插入一列行号。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::wstring str;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( y > 0 )  str += L"\n";
		str += ( y == 0 ) ? std::wstring( L"No" ) : std::to_wstring( y );
	}
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;
	cs.yLineTop = 0;
	cs.yLines = nLines;
	cs.pBuf = &str[0];
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // 最后一行可能为空
	Editor_SetColumn( hwndView, &cs );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 16.7 或之后的版本。
