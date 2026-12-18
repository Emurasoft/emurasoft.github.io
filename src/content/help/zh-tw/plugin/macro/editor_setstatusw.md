# Editor\_SetStatusW

在狀態列上顯示一條 Unicode 消息。您能直接用該內嵌函式或明確地發送 [EE\_SET\_STATUSW](../message/ee_set_statusw) 消息。

```cpp
void Editor_SetStatusW( HWND hwnd, LPCWSTR szStatus, UINT nFlags = 0 );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szStatus`

指定要顯示在狀態列上的消息文字。

`nFlags`

指定以下值的組合。只有在包含 plugin.h 之前定義了 `EE_STRICT` 時，此參數才可用。

| 值 | 含義 |
| --- | --- |
| STATUS\_FLAG\_NONE | 用正常顏色顯示消息。 |
| STATUS\_FLAG\_MESSAGE | 用預設醒目提示顏色顯示消息。 |
| STATUS\_FLAG\_WARNING | 用黃色背景顯示消息。 |
| STATUS\_FLAG\_ERROR | 用紅色背景顯示消息。 |
| STATUS\_FLAG\_ERASE\_SHORTLY | 顯示消息約一秒鐘後將其清除。 |

## 返回值

不使用返回值。
