# EP\_QUERY\_PROPERTIES

查询属性是否可用。

```
EP_QUERY_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 参数

`hwndParent`

插件设置对话框的窗口句柄，或从菜单打开属性时 EmEditor 视图的窗口句柄。

## 返回值

如果属性可用，你必须返回 TRUE；如果属性不可用，则必须返回 FALSE。

如果使用[框架](../framework/index)，收到此消息时会调用类中的函数 `QueryProperties`。有关示例，请参阅[属性对话框 (教程)](../tutorial/dialog)。
