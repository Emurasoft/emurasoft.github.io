# EP\_QUERY\_PROPERTIES

查詢屬性是否被啟用。

```
EP_QUERY_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 參數

`hwndParent`

外掛程式設置對話方塊的視窗控制代碼，或從功能表打開屬性時，EmEditor 檢視的視窗控制代碼。

## 返回值

您必須返回 TRUE 如果屬性可用，或 FALSE 如果屬性不可用。
