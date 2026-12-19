# Editor\_GetRedraw

檢索在 EmEditor 中允許或禁止重繪變更的旗標。您能直接用該內嵌函式或明確地傳送
[EE\_GET\_REDRAW](../message/ee_get_redraw) 訊息。

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

## 返回值

如果會重繪變更，返回值為 TRUE。如果不重繪變更，返回值為 FALSE。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
