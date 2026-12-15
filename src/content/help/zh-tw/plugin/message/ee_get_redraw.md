# EE\_GET\_REDRAW

檢索在 EmEditor 中允許或禁止重繪變更的旗標。您能明確地發送該消息或用 [Editor\_GetRedraw](../macro/editor_getredraw) 內嵌函式。

```cpp
EE_GET_REDRAW
wParam = (WPARAM) 0;
lParam = (LPARAM) 0;
```

## 參數

無。

## 返回值

如果目前旗標允許重繪變更，返回 TRUE。如果目前旗標禁止重繪變更，返回 FALSE。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
