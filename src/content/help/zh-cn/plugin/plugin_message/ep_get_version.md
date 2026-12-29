# EP\_GET\_VERSION

检索插件版本。

```
EP_GET_VERSION
hwnd = hwndParent;
wParam = cb;
lParam = szVersion;
```

## 参数

`hwndParent`

插件设置对话框的窗口句柄。

`cb`

指定要复制到缓冲区的最大字符数，包括 NULL 字符。

`szVersion`

指针指向会接收文本的缓冲区。

## 返回值

返回值是一个能接收文本的缓冲区的必需大小。

## 备注

如果定义了 \_UNICODE，EP\_GET\_VERSION 被定义为 EP\_GET\_VERSIONW（szVersion 为 LPWSTR），否则被定义为 EP\_GET\_VERSIONA（szVersion 为 LPSTR）。EmEditor 首先发送 EP\_GET\_VERSIONW，如果插件没有返回版本，则发送 EP\_GET\_VERSIONA。如果两者都没有返回版本，EmEditor 会显示插件 DLL 的文件版本。

如果使用[框架](../framework/index)，则无需处理此消息，只需在类中设置 `_IDS_VER`。请参阅[所需的成员变量](../member_variables/index)。

有关不使用框架的示例，请参阅[不使用框架的插件 (教程)](../tutorial/no_framework)。
