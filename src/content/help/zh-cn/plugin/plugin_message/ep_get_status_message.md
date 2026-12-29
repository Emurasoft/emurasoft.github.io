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

如果使用[框架](../framework/index)，则无需处理此消息，只需在类中设置 `_IDS_STATUS`。请参阅[所需的成员变量](../member_variables/index)。

有关不使用框架的示例，请参阅[不使用框架的插件 (教程)](../tutorial/no_framework)。
