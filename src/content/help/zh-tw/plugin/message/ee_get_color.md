# EE\_GET\_COLOR

檢索指定部分的文字、背景顏色以及樣式。您能明確地送出該資訊或用 [Editor\_GetColor](../macro/editor_getcolor) 內嵌函式。

```cpp
EE_GET_COLOR
wParam = 0;
lParam = (LPARAM) (GET_COLOR_INFO*) pGetColorInfo;
```

## 參數

`pGetColorInfo`

指標指向 [GET\_COLOR\_INFO](../structure/get_color_info) 結構。

## 返回值

返回值是 TRUE 如果透過的話，或 FALSE 如果未透過的話。

## 支援版本

支援 Version 14.4 以及之後的版本。
