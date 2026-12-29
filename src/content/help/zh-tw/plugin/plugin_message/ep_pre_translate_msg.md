# EP\_PRE\_TRANSLATE\_MSG

在每個 Windows 訊息被轉換之前呼叫。

```
EP_PRE_TRANSLATE_MSG
hwnd = hwndView;
wParam = 0;
lParam = (LPARAM) (MSG*) pMsg;
```

## 參數

`hwndView`

EmEditor 檢視的視窗控制代碼。

`pMsg`

指向被轉換之前的視窗訊息的指標。

## 返回值

如果返回值是 TRUE，該訊息不會再被轉換或分派，也不會傳送給其餘的外掛程式。如果返回值是 FALSE，EmEditor 會繼續處理該訊息。

如果使用[框架](../framework/index)，收到此訊息時會呼叫類別中的函式 `PreTranslateMessage`。如需範例，請參閱[處理按鍵 (教學)](../tutorial/keys)。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
