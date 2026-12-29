# EP\_SET\_PROPERTIES

请求插件显示属性。

```
EP_SET_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 参数

`hwndParent`

插件设置对话框的窗口句柄，或从菜单打开属性时 EmEditor 视图的窗口句柄。

## 返回值

如果已显示属性，你必须返回 TRUE；如果没有显示属性，则必须返回 FALSE。

如果使用[框架](../framework/index)，收到此消息时会调用类中的函数 `SetProperties`。有关示例，请参阅[属性对话框 (教程)](../tutorial/dialog)。
