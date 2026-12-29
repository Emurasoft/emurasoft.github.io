# Editor\_SetStatusW

在状态栏上显示一条 Unicode 消息。你能直接用该内联函数或明确地发送 [EE\_SET\_STATUSW](../message/ee_set_statusw) 消息。

如果状态栏已隐藏，则不执行任何操作。

```cpp
void Editor_SetStatusW( HWND hwnd, LPCWSTR szStatus, UINT nFlags = 0 );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szStatus`

指定要显示在状态栏上的消息文本。

`nFlags`

指定 STATUS\_FLAG\_NONE、STATUS\_FLAG\_MESSAGE、STATUS\_FLAG\_WARNING 和 STATUS\_FLAG\_ERROR 中的一个值。它可以与 STATUS\_FLAG\_ERASE\_SHORTLY 组合使用。此参数仅在 C++ 中可用。

| 值 | 含义 |
| --- | --- |
| STATUS\_FLAG\_NONE | 用正常颜色显示消息。支持 Version 22.1.3 或之后的版本。 |
| STATUS\_FLAG\_MESSAGE | 用默认高亮颜色显示消息。支持 Version 22.1.3 或之后的版本。 |
| STATUS\_FLAG\_WARNING | 用黄色背景显示消息。支持 Version 22.1.3 或之后的版本。 |
| STATUS\_FLAG\_ERROR | 用红色背景显示消息。支持 Version 22.1.3 或之后的版本。 |
| STATUS\_FLAG\_ERASE\_SHORTLY | 显示消息约一秒钟后将其清除。支持 Version 22.1.3 或之后的版本。 |

## 返回值

不使用返回值。

## 示例

下面的示例在状态栏上显示警告。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
