# EE\_SHOW\_TIP

顯示或隱藏工具提示。您能明確地傳送該訊息或用 [Editor\_ShowTip](../macro/editor_showtip) 內嵌函式。

```cpp
EE_SHOW_TIP
wParam = (WPARAM) 0;
lParam = (LPARAM) (TIP_INFO*) pTipInfo;
```

## 參數

`pTipInfo`

指標指向 [TIP\_INFO](../structure/tip_info) 結構。

## 返回值

不使用返回值。

## 版本

支援 EmEditor 16.9 或之後的版本。
