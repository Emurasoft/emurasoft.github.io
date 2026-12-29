# EP\_USER\_MSG

向插件发送用户定义的消息。

```
EP_USER_MSG
hwnd = hwndView;
wParam = wParam;
lParam = lParam;
```

## 参数

`hwndView`

EmEditor 视图的窗口句柄。

`wParam`

第一个参数。该参数的含义取决于插件。

`lParam`

第二个参数。该参数的含义取决于插件。

## 返回值

返回值的含义取决于该插件。

## 备注

当另一个插件用 PLUGIN\_FLAG\_USER\_MSG 调用 [Editor\_ExecPlugin](../macro/editor_execplugin) 内联函数，或者宏用 eePluginUserMessage 调用 [`ExecutePlugin`](../../macro/editor/editor_executeplugin) 方法时，会发送此消息。

如果使用[框架](../framework/index)，收到此消息时会调用类中的函数 `UserMessage`。

## 示例

下面的示例返回收到的数字与字符串长度之和。

```cpp
LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	LPCWSTR psz = (LPCWSTR)lParam;
	return (LRESULT)( wParam + ( psz ? wcslen( psz ) : 0 ) );
}
```

[与宏和其他插件交换数据 (教程)](../tutorial/messages)中有更长的示例。

## 版本

支持 Version 15.5 或之后的版本。
