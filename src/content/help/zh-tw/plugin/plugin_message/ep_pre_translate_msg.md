# EP\_PRE\_TRANSLATE\_MSG

在每個 Windows 消息被轉換之前調用。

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

指向被轉換之前的視窗消息的指標。

## 返回值

如果返回值是 TRUE，該消息不會再被轉換或分派，也不會發送給其餘的外掛程式。如果返回值是 FALSE，EmEditor 會繼續處理該消息。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
