# Editor\_GetClipPos

檢索剪貼簿記錄中的目前的位置。您能直接用該內嵌函式或明確地發送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
消息。

```cpp
int Editor_GetClipPos( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

## 返回值

返回值是剪貼簿記錄中的目前位置。如果消息失敗，返回值是 -1。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
