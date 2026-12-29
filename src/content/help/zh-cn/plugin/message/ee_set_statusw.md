# EE\_SET\_STATUSW

在状态栏上显示一条 Unicode 消息。你能明确地发送该消息或用 [Editor\_SetStatusW](../macro/editor_setstatusw) 内联函数。

如果状态栏已隐藏，则不执行任何操作。

```cpp
EE_SET_STATUSW
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szStatus;
```

## 参数

`szStatus`

指定要显示在状态栏上的消息文本。

`nFlags`

指定 STATUS\_FLAG\_NONE、STATUS\_FLAG\_MESSAGE、STATUS\_FLAG\_WARNING 和 STATUS\_FLAG\_ERROR 中的一个值。它可以与 STATUS\_FLAG\_ERASE\_SHORTLY 组合使用。

| 值 | 含义 |
| --- | --- |
| STATUS\_FLAG\_NONE | 用正常颜色显示消息。支持 Version 22.1.3 或之后的版本。 |
| STATUS\_FLAG\_MESSAGE | 用默认高亮颜色显示消息。支持 Version 22.1.3 或之后的版本。 |
| STATUS\_FLAG\_WARNING | 用黄色背景显示消息。支持 Version 22.1.3 或之后的版本。 |
| STATUS\_FLAG\_ERROR | 用红色背景显示消息。支持 Version 22.1.3 或之后的版本。 |
| STATUS\_FLAG\_ERASE\_SHORTLY | 显示消息约一秒钟后将其清除。支持 Version 22.1.3 或之后的版本。 |

## 返回值

不使用返回值。
