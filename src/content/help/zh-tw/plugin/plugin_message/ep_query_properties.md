# EP\_QUERY\_PROPERTIES

查詢屬性是否可用。

```
EP_QUERY_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## 參數

`hwndParent`

外掛程式設定對話方塊的視窗控制代碼，或從功能表開啟屬性時，EmEditor 檢視的視窗控制代碼。

## 返回值

如果屬性可用，您必須返回 TRUE；如果屬性不可用，則必須返回 FALSE。

如果使用[框架](../framework/index)，收到此訊息時會呼叫類別中的函式 `QueryProperties`。如需範例，請參閱[屬性的對話方塊 (教學)](../tutorial/dialog)。
