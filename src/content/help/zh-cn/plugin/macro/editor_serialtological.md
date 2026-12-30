# Editor\_SerialToLogical

把序列位置转换为逻辑坐标。序列位置是从整个文本的开头算起的字符的索引（从零开始）。换行符也计算在内：CR+LF 计为两个字符，仅 CR 或仅 LF 计为一个字符。你能直接用该内联函数或明确地发送 [EE\_SERIAL\_TO\_LOGICAL](../message/ee_serial_to_logical) 消息。

```cpp
void Editor_SerialToLogical( HWND hwnd, UINT_PTR nSerial, POINT_PTR* pptLogical );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nSerial`

指定一个要被转换的序列位置。如果该位置超出文本末尾，则返回文本末尾的坐标。

`pptLogical`

指针指向一个将接收转换后的逻辑坐标的 [POINT\_PTR 结构](../structure/point_ptr)。

## 返回值

不使用返回值。

## 示例

下面的示例选择文档中第 100 个字符之后的 10 个字符。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_SerialToLogical( hwndView, 100, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_SerialToLogical( hwndView, 110, &pt );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
