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

你必须返回 TRUE 如果属性被显示，或 FALSE 如果属性没有被显示。
