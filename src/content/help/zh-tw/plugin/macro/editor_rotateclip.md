# Editor\_RotateClip

輪換剪貼簿記錄的項目。剪貼簿的內容會被新的第一個項目取代。您能直接用該內嵌函式或明確地傳送 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 訊息。

```cpp
UINT Editor_RotateClip( HWND hwnd, int iDirection );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDirection`

指定旋轉的方向。如果此值為正，第一個（最新的）項目會移到剪貼簿記錄的末尾。如果此值為負，最後一個項目會移到最前面。如果此值為 0，剪貼簿記錄不會變更。

## 返回值

如果成功的話，返回值是 1。如果剪貼簿記錄為空或 `iDirection` 為 0，返回值是 -1。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
