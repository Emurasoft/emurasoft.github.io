# EE\_SET\_STATUSW

在狀態列上顯示一條 Unicode 訊息。您能明確地傳送該訊息或用 [Editor\_SetStatusW](../macro/editor_setstatusw) 內嵌函式。

如果狀態列已隱藏，則不執行任何動作。

```cpp
EE_SET_STATUSW
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szStatus;
```

## 參數

`szStatus`

指定要顯示在狀態列上的訊息文字。

`nFlags`

指定 STATUS\_FLAG\_NONE、STATUS\_FLAG\_MESSAGE、STATUS\_FLAG\_WARNING 和 STATUS\_FLAG\_ERROR 其中之一。您可以將它與 STATUS\_FLAG\_ERASE\_SHORTLY 組合。

| 值 | 含義 |
| --- | --- |
| STATUS\_FLAG\_NONE | 用正常顏色顯示訊息。支援 22.1.3 或之後的版本。 |
| STATUS\_FLAG\_MESSAGE | 用預設醒目提示顏色顯示訊息。支援 22.1.3 或之後的版本。 |
| STATUS\_FLAG\_WARNING | 用黃色背景顯示訊息。支援 22.1.3 或之後的版本。 |
| STATUS\_FLAG\_ERROR | 用紅色背景顯示訊息。支援 22.1.3 或之後的版本。 |
| STATUS\_FLAG\_ERASE\_SHORTLY | 顯示訊息約一秒鐘後將其清除。支援 22.1.3 或之後的版本。 |

## 返回值

不使用返回值。
