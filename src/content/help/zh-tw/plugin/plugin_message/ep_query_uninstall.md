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
