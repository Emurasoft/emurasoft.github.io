# EE\_LOGICAL\_TO\_SERIAL

把邏輯座標轉換為序列位置。序列位置是從整個文字的開頭算起的字元索引，從零開始。換行字元也會計算在內：CR+LF 計為兩個字元，僅 CR 或僅 LF 計為一個字元。您能明確地傳送該訊息或用 [Editor\_LogicalToSerial](../macro/editor_logicaltoserial) 內嵌函式。

```cpp
EE_LOGICAL_TO_SERIAL
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptLogical
```

## 參數

`pptLogical`

指標指向一個指定要被轉換的邏輯座標的 [POINT\_PTR 結構](../structure/point_ptr)。該位置必須存在於文件中。如果位置超出行尾或文件結尾，會返回錯誤的值。

## 返回值

返回序列位置。
