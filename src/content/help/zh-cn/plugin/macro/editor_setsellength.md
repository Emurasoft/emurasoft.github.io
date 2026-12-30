# Editor\_SetSelLength

变更选区的字符长度。你能直接用该内联函数或明确地发送
[EE\_SET\_SEL\_LENGTH](../message/ee_set_sel_length)
消息。

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nLen`

指定选区的长度（以字符为单位）。CR+LF 计为两个字符。新选区从当前选区的开头开始；如果没有选择任何内容，则从光标位置开始。如果此参数为 0，则取消选择，光标会移动到选区的开头。光标停留在新选区的开头，但在快速查看模式下会移动到末尾。

## 返回值

不使用返回值。

## 示例

下面的示例从选区的开头开始选择 5 个字符。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetSelLength( hwndView, 5 );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
