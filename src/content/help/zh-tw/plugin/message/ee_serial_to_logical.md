# EE\_SERIAL\_TO\_LOGICAL

把序列位置轉換為邏輯座標。序列位置是從整個文字的開頭算起的字元索引，從零開始。換行字元也會計算在內：CR+LF 計為兩個字元，僅 CR 或僅 LF 計為一個字元。您能明確地傳送該訊息或用 [Editor\_SerialToLogical](../macro/editor_serialtological) 內嵌函式。

```cpp
EE_SERIAL_TO_LOGICAL
wParam = (WPARAM) (UINT_PTR) nSerial;
lParam = (LPARAM) (POINT_PTR*) pptLogical;
```

## 參數

`nSerial`

指定一個要被轉換的序列位置。如果該位置超出文字結尾，則傳回文字結尾的座標。

`pptLogical`

指標指向一個將接收轉換後的邏輯座標的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。
