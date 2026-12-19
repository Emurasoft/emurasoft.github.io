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

外掛程式設定對話方塊的視窗控制代碼，或從功能表開啟屬性時，EmEditor 檢視的視窗控制代碼。

## 返回值

如果已顯示屬性，您必須返回 TRUE；如果沒有顯示屬性，則必須返回 FALSE。
