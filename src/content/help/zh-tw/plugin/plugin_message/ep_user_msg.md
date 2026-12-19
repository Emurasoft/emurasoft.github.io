# EP\_USER\_MSG

向外掛程式傳送使用者定義的訊息。

```
EP_USER_MSG
hwnd = hwndView;
wParam = wParam;
lParam = lParam;
```

## 參數

`hwndView`

EmEditor 檢視的視窗控制代碼。

`wParam`

第一個參數。該參數的含義取決於外掛程式。

`lParam`

第二個參數。該參數的含義取決於外掛程式。

## 返回值

返回值的含義取決於該外掛程式。

## 備註

當另一個外掛程式用 PLUGIN\_FLAG\_USER\_MSG 呼叫 [Editor\_ExecPlugin](../macro/editor_execplugin) 內嵌函式，或者巨集用 eePluginUserMessage 呼叫 [`ExecutePlugin`](../../macro/editor/editor_executeplugin) 方法時，會傳送這個訊息。

## 版本

支援 Version 15.5 或之後的版本。
