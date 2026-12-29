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

外掛程式設定對話方塊的視窗控制代碼。

`cb`

指定要複製到緩衝區的最大字元數，包括 NULL 字元。

`szName`

指標指向會接收文字的緩衝區。

## 返回值

返回值是一個能接收文字的緩衝區的必需大小。

## 備註

定義了 \_UNICODE 時，EP\_GET\_NAME 被定義為 EP\_GET\_NAMEW (szName 為 LPWSTR)，否則被定義為 EP\_GET\_NAMEA (szName 為 LPSTR)。EmEditor 先傳送 EP\_GET\_NAMEW，如果外掛程式沒有返回名稱，再傳送 EP\_GET\_NAMEA。

如果使用[框架](../framework/index)，則無需處理此訊息，只需在類別中設定 `_IDS_NAME`。請參閱[所需的成員變數](../member_variables/index)。

如需不使用框架的範例，請參閱[不使用框架的外掛程式 (教學)](../tutorial/no_framework)。
