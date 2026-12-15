# EP\_SET\_UNINSTALL

卸载插件。

```
EP_SET_UNINSTALL
hwnd = hwndParent;
wParam = (WPARAM) (LPWSTR) pszUninstallCommand;
lParam = (LPARAM) (LPWSTR) pszUninstallParam;
```

## 参数

`hwndParent`

插件设置对话框的窗口句柄。

`pszUninstallCommand`

指针指向一个 MAX\_PATH 个字符的缓冲区，该缓冲区接收当返回值是 UNINSTALL\_RUN\_COMMAND 时要运行的指令。

`pszUninstallParam`

指针指向一个 MAX\_PATH 个字符的缓冲区，该缓冲区接收当返回值是 UNINSTALL\_RUN\_COMMAND 时要运行的命令的参数。

## 返回值

返回值可以是下列值之一。

| 值 | 含义 |
| --- | --- |
| UNINSTALL\_FALSE | 不卸载。 |
| UNINSTALL\_SIMPLE\_DELETE | 只移除 DLL 插件文件。 |
| UNINSTALL\_RUN\_COMMAND | 运行指定的命令。 |

TRUE (1) 与 UNINSTALL\_SIMPLE\_DELETE 含义相同，FALSE (0) 与 UNINSTALL\_FALSE 含义相同。

## 备注

如果返回值不是 UNINSTALL\_FALSE，EmEditor 会先发送 [EVENT\_CLOSE](../event/index) 事件并释放插件 DLL，然后再删除 DLL 文件或运行命令。

## 版本

支持 Version 3.00 或之后的版本。但是，返回值 UNINSTALL\_RUN\_COMMAND 以及 pszUninstallCommand 参数还有 pszUninstallParam 参数支持 Version 6.00 或之后的版本。
