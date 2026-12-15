# Editor\_DoIdle

重新整理工具列，視窗標題，標籤頁及其他。您能直接用該內嵌函式或明確地發送 [EE\_DO\_IDLE](../message/ee_do_idle) 消息。

```cpp
void Editor_DoIdle( HWND hwnd, BOOL bResetTab );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

`bResetTab`

重新整理標籤頁。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 5.00 或之後的版本。
