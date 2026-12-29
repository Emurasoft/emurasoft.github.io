# Editor\_GetSelLength

检索所选文本的长度。你可以使用此内联函数，或显式发送 [EE\_GET\_SEL\_LENGTH](../message/ee_get_sel_length) 消息。

```cpp
UINT_PTR Editor_GetSelLength( HWND hwnd, size_t nMaxLen = 0 );
```

## 参数

`hwnd`

指定 EmEditor 的视图或框架窗口句柄。

`nMaxLen`

指定最大长度。如果长度超过此值，则返回该值。如果此参数为 0 或省略，则不限制长度。存在多个选区时，返回值可能大于此值。在快速查看模式下，如果所选字符超过 67,108,864 个，则返回此值，因此如果此参数为 0，返回值为 0。

## 返回值

返回值为所选文本的长度。

## 示例

下面的示例在状态栏上显示所选字符的数量。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are selected.", Editor_GetSelLength( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 26.1 或更新版本。
