# EP\_QUERY\_UNINSTALL

查询插件是否可以被卸载。

```
EP_QUERY_UNINSTALL
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 参数

`hwndParent`

插件设置对话框的窗口句柄。

## 返回值

如果该插件能被卸载，返回值是 TRUE。如果该插件不能被卸载，返回值是 FALSE。
