# EP\_GET\_NAME

檢索外掛程式名稱。

```
EP_GET_NAME
hwnd = hwndParent;
wParam = cb;
lParam = szName;
```

## 參數

`hwndParent`

外掛程式設置對話方塊的視窗控制代碼。

`cb`

指定要複製到緩沖區的最大字元數，包括 NULL 字元。

`szName`

指針指向會接收文字的緩沖區。

## 返回值

返回值是一個能接收文字的緩沖區的必需大小。
