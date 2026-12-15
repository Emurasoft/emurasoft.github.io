# Editor\_GetRedraw

檢索在 EmEditor 中允許或禁止重繪變更的標志。您能直接用該內嵌函式或明確地發送
[EE\_GET\_REDRAW](../message/ee_get_redraw) 消息。

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

## 返回值

如果會重繪變更，返回值為 TRUE。如果不重繪變更，返回值為 FALSE。

## 支持版本

支持 EmEditor 5.00 或之後的版本。
