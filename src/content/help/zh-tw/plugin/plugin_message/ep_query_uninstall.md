# EP\_QUERY\_UNINSTALL

查詢外掛程式是否可以被解除安裝。

```
EP_QUERY_UNINSTALL
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 參數

`hwndParent`

外掛程式設定對話方塊的視窗控制代碼。

## 返回值

如果該外掛程式能被解除安裝，返回值是 TRUE。如果該外掛程式不能被解除安裝，返回值是 FALSE。

如果使用[框架](../framework/index)，收到此訊息時會呼叫類別中的函式 `QueryUninstall`。如需範例，請參閱[EP\_SET\_UNINSTALL](ep_set_uninstall)。
