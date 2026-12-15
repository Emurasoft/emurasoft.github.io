# EP\_SET\_UNINSTALL

卸載外掛程式。

```
EP_SET_UNINSTALL
hwnd = hwndParent;
wParam = (WPARAM) (LPTSTR) pszUninstallCommand;
lParam = (LPARAM) (LPTSTR) pszUninstallParam;
```

## 參數

`hwndParent`

外掛程式設定對話方塊的視窗處理。

`pszUninstallCommand`

指針指向一個 MAX\_PATH 個字元的緩沖區，用來接收當返回值是 UNINSTALL\_RUN\_COMMAND 時要運行的指令。

`pszUninstallParam`

指針指向一個 MAX\_PATH 個字元的緩沖區，用來接收當返回值是 UNINSTALL\_RUN\_COMMAND 時要運行的命令的參數。

## 返回值

返回值可以是下列值之一。

|     |     |
| --- | --- |
| UNINSTALL\_FALSE | 不卸載。 |
| UNINSTALL\_SIMPLE\_DELETE | 只移除 DLL 外掛程式檔案。 |
| UNINSTALL\_RUN\_COMMAND | 運行指定的命令。 |

TRUE (1) 與 UNINSTALL\_SIMPLE\_DELETE 意思相同，FALSE (0) 與 UNINSTALL\_FALSE 意思相同。

## 版本

支持 Version 3.00 或之後的版本。但是，返回值 UNINSTALL\_RUN\_COMMAND 以及 pszUninstallCommand 參數還有 pszUninstallParam 參數支持 Version 6.00 或之後的版本。
