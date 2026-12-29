# 插件和多个窗口 (教程)

EmEditor 可以有多个窗口，所有窗口都使用你的 DLL 的同一个副本。 {{win}}

## 单个窗口的数据

框架会为每个窗口创建一个你的类的对象，并在窗口关闭时将其删除。请将属于某个窗口的数据放在类中：

```cpp
class CMyFrame : public CETLFrame<CMyFrame>
{
	// ...
	int m_nCount = 0;
};
```

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	m_nCount++;
	WCHAR sz[80];
	swprintf_s( sz, L"This window ran the plug-in %d times.", m_nCount );
	Editor_SetStatusW( hwndView, sz );
}
```

每个窗口都有自己的数字。在类中，`m_hWnd` 是窗口（框架窗口）的句柄。在大多数函数中，你可以用它代替 `hwndView`。

## 所有窗口的数据

全局变量和静态变量属于进程的所有窗口。如果插件一次只能在一个窗口中运行，请将 `_ALLOW_MULTIPLE_INSTANCES` 设置为 FALSE。

## 查找对象

在窗口过程或对话框过程中，你只有窗口句柄。框架的以下函数会返回对象：

```cpp
CMyFrame* pFrame = static_cast<CMyFrame*>( GetFrame( hwnd ) );
```

`GetFrame` 适用于属于 EmEditor 窗口的所有窗口，即视图、分栏和对话框。窗口正在关闭时，它可能返回 NULL，因此请检查结果。

## 对象和插件的结束

用户可以在 EmEditor 运行时删除或关闭插件。发生 `EVENT_CLOSE_FRAME` 时，请关闭你的窗口，停止计时器和线程，并释放内存。如果在卸载 DLL 之后仍有代码在运行，EmEditor 会停止工作。

## 另请参阅

- [框架函数](../framework/index)
- [响应事件 (教程)](events)
- [保存设置 (教程)](settings)
- [插件参考中的术语](../terms)
