# EP\_GET\_STATUS\_MESSAGE

检索用 \\n 与工具栏提示文本合并的状态栏文本。

```
EP_GET_STATUS_MESSAGE
hwnd = hwndParent;
wParam = cch;
lParam = (LPARAM) (LPWSTR) szText;
```

## 参数

`hwndParent`

EmEditor 视图的窗口句柄。此值可以为 NULL。

`cch`

指定要复制到缓冲区的最大字符数，包括 NULL 字符。

`szText`

指针指向会接收文本的缓冲区。

## 返回值

返回值是一个能接收文本的缓冲区的必需大小。

## 备注

当 [GetStatusMessageID](../exports/index) 导出函数返回零时，EmEditor 发送此消息。
