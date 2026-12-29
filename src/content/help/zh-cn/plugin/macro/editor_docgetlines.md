# Editor\_DocGetLines

检索指定文档的行数。你能直接用该内联函数或明确地发送 [EE\_GET\_LINES](../message/ee_get_lines) 消息。

```cpp
UINT_PTR Editor_DocGetLines( HWND hwnd, int iDoc, int nLogical );
UINT_PTR Editor_DocGetLines( HWND hwnd, HEEDOC hDoc, int nLogical );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDoc`

指定目标文档的标签页的索引（从零开始）。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。如果指定值为 -1，当前活动文档会被设为目标文档。

`hDoc`

指定目标文档的句柄。如果指定 NULL，则当前的活动文档将成为目标。

`nLogical`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| POS\_VIEW | 显示坐标 |
| POS\_LOGICAL\_A | 逻辑坐标（把双字节字符计为两个） |
| POS\_LOGICAL\_W | 逻辑坐标（把双字节字符计为一个） |

## 返回值

返回文档的行数。如果最后的一行以回车结尾，那么最后的一行也会被算在内。如果文本为空，返回 1。

## 示例

下面的示例显示所有打开的文档的行数。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nTotal = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		nTotal += Editor_DocGetLines( hwndView, hDoc, POS_LOGICAL_W );
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d documents have %Iu lines.", nDocs, nTotal );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
