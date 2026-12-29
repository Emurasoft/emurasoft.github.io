# EP\_SET\_UNINSTALL

解除安裝外掛程式。

```
EP_SET_UNINSTALL
hwnd = hwndParent;
wParam = (WPARAM) (LPWSTR) pszUninstallCommand;
lParam = (LPARAM) (LPWSTR) pszUninstallParam;
```

## 參數

`hwndParent`

外掛程式設定對話方塊的視窗控制代碼。

`pszUninstallCommand`

指標指向一個 MAX\_PATH 個字元的緩衝區，用來接收當返回值是 UNINSTALL\_RUN\_COMMAND 時要執行的指令。

`pszUninstallParam`

指標指向一個 MAX\_PATH 個字元的緩衝區，用來接收當返回值是 UNINSTALL\_RUN\_COMMAND 時要執行的命令的參數。

## 返回值

返回值可以是下列值之一。

| 值 | 含義 |
| --- | --- |
| UNINSTALL\_FALSE | 不解除安裝。 |
| UNINSTALL\_SIMPLE\_DELETE | 只移除 DLL 外掛程式檔案。 |
| UNINSTALL\_RUN\_COMMAND | 執行指定的命令。 |

TRUE (1) 與 UNINSTALL\_SIMPLE\_DELETE 意思相同，FALSE (0) 與 UNINSTALL\_FALSE 意思相同。

## 備註

如果返回值不是 UNINSTALL\_FALSE，EmEditor 會先傳送 [EVENT\_CLOSE](../event/index) 事件並釋放外掛程式 DLL，然後再刪除 DLL 檔案或執行命令。

如果使用[框架](../framework/index)，收到此訊息時會呼叫類別中的函式 `SetUninstall`。

## 範例

以下範例會先詢問使用者，然後刪除外掛程式的設定，並讓 EmEditor 刪除 DLL 檔案。

```cpp
BOOL CMyFrame::QueryUninstall( HWND hDlg )
{
	return TRUE;
}

BOOL CMyFrame::SetUninstall( HWND hDlg, LPWSTR pszUninstallCommand, LPWSTR pszUninstallParam )
{
	if( MessageBoxW( hDlg, L"Uninstall My Plug-in?", L"My Plug-in", MB_YESNO ) != IDYES )  return UNINSTALL_FALSE;
	EraseProfile();   // 刪除設定
	return UNINSTALL_SIMPLE_DELETE;   // EmEditor 會刪除 DLL
}
```

## 版本

支援 Version 3.00 或之後的版本。但是，返回值 UNINSTALL\_RUN\_COMMAND 以及 pszUninstallCommand 參數還有 pszUninstallParam 參數支援 Version 6.00 或之後的版本。
