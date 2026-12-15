# EP\_DISABLE\_AUTO\_COMPLETE

查询是否应该停用括号/引号自动完成功能。这个功能由配置属性中 [**高亮 (2)** 页面](../../dlg/properties/highlight2/index) 上的 **自动完成括号/引号标记** 复选框定义。

```
EP_DISABLE_AUTO_COMPLETE
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## 参数

`hwndView`

EmEditor 视图的窗口句柄。

## 返回值

如果应该停用自动完成功能，您必须返回 TRUE；如果允许使用自动完成功能，则必须返回 FALSE。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
