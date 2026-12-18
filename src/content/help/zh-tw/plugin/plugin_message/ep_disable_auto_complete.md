# EP\_DISABLE\_AUTO\_COMPLETE

查詢是否應該停用括弧/引號自動完成功能。這個功能由組態屬性中 [**醒目提示 (2)** 頁面](../../dlg/properties/highlight2/index) 上的 **自動完成括弧/引號** 核取方塊定義。

```
EP_DISABLE_AUTO_COMPLETE
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## 參數

`hwndView`

EmEditor 檢視的視窗控制代碼。

## 返回值

如果應該停用自動完成功能，您必須返回 TRUE；如果允許使用自動完成功能，則必須返回 FALSE。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
