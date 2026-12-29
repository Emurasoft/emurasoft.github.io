# EP\_SYNC\_NOW

如果支援同步功能，則指示外掛程式立即同步。

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## 參數

`hwndView`

使用中的 EmEditor 檢視的視窗控制代碼。

`nFlags`

這個旗標可以包括以下值的組合。SYNC\_FLAG\_SEND 和 SYNC\_FLAG\_RECEIVE 不能同時指定。

| 值 | 含義 |
| --- | --- |
| SYNC\_FLAG\_SEND | 外掛程式應傳送設定。 |
| SYNC\_FLAG\_RECEIVE | 外掛程式應接收設定。 |
| SYNC\_FLAG\_FORCE | 與 SYNC\_FLAG\_RECEIVE 一起使用時，即使設定檔案的時間戳記很舊，外掛程式也應該接收設定。與 SYNC\_FLAG\_SEND 一起使用時，即使同步資料夾中的設定較新，外掛程式也應該傳送設定。 |
| SYNC\_FLAG\_REFRESH\_UI | 外掛程式應在收到設定後更新 UI。 |

## 返回值

返回值被忽略。

如果使用[框架](../framework/index)，收到此訊息時會呼叫類別中的函式 `SyncNow`。

## 版本

支援 Version 20.9 或之後的版本。
