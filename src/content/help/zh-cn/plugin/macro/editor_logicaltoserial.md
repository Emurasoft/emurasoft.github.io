# Editor\_LogicalToSerial

把逻辑坐标转换为序列位置。序列位置是从整个文本的开头算起的字符的索引（从零开始）。换行符也计算在内：CR+LF 计为两个字符，仅 CR 或仅 LF 计为一个字符。你能直接用该内联函数或明确地发送 [EE\_LOGICAL\_TO\_SERIAL](../message/ee_logical_to_serial) 消息。

```cpp
UINT_PTR Editor_LogicalToSerial( HWND hwnd, POINT_PTR* pptLogical );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptLogical`

指针指向一个指定要被转换的逻辑坐标的 [POINT\_PTR 结构](../structure/point_ptr)。该位置必须存在于文档中。如果位置超出行尾或文档末尾，会返回错误的值。

## 返回值

返回序列位置。

## 示例

下面的示例以从文档开头算起的字符数显示光标的位置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are before the cursor.", Editor_LogicalToSerial( hwndView, &pt ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
