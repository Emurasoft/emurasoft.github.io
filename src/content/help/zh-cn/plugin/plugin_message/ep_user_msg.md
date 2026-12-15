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

## 版本

支持 Version 15.5 或之后的版本。
