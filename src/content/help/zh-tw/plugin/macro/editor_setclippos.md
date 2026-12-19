# Editor\_SetClipPos

在剪貼簿記錄上設定目前的位置。您能直接用該內嵌函式或明確地傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
訊息。

```cpp
UINT Editor_SetClipPos( HWND hwnd, int iPos );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iPos`

在剪貼簿記錄上指定新位置。

## 返回值

返回值是剪貼簿記錄中的新位置。如果訊息失敗，返回值是 -1。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
