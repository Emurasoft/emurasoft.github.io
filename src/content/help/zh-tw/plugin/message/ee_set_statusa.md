# EE\_SET\_STATUSA

在狀態列上顯示一條 ANSI 訊息。您能明確地傳送該訊息或用 [Editor\_SetStatusA](../macro/editor_setstatusa) 內嵌函式。

如果狀態列已隱藏，則不執行任何動作。

```cpp
EE_SET_STATUSA
wParam = 0;
lParam = (LPARAM) (LPCSTR) szStatus;
```

## 參數

`szStatus`

指定要顯示在狀態列上的訊息文字。

## 返回值

不使用返回值。
