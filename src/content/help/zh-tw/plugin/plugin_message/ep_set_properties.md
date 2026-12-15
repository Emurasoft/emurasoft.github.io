# EP\_SET\_PROPERTIES

請求外掛程式顯示屬性。

```
EP_SET_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 參數

`hwndParent`

外掛程式設置對話方塊的視窗控制代碼，或從功能表打開屬性時，EmEditor 檢視的視窗控制代碼。

## 返回值

您必須返回 TRUE 如果屬性被顯示，或 FALSE 如果屬性沒有被顯示。
