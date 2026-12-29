# EE\_REDRAW

在 EmEditor 中允許或禁止重繪變更。您能明確地傳送該訊息或用
[Editor\_Redraw](../macro/editor_redraw) 內嵌函式。

```cpp
EE_REDRAW
wParam = (WPARAM)bRedraw;
lParam = (LPARAM)0;
```

## 參數

`bRedraw`

指定重繪狀態。如果該參數是 TRUE，內容會在發生變更之後被重繪。如果該參數是 FALSE，內容將不能在發生變更之後被重繪。如果沒有停止重繪，TRUE 不會執行任何動作。呼叫次數不會計算：以 TRUE 呼叫一次，就會結束先前所有以 FALSE 進行的呼叫。

## 返回值

不使用返回值。
