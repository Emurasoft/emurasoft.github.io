# Editor\_GetRedraw

檢索在 EmEditor 中允許或禁止重繪變更的標志。您能直接用該內嵌函式或明確地發送
[EE\_GET\_REDRAW](../message/ee_get_redraw) 消息。

```cpp
Editor_GetRedraw( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 視圖或框架的視窗控制代碼。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 5.00 或之後的版本。
