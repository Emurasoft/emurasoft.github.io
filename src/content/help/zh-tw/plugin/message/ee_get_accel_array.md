# EE\_GET\_ACCEL\_ARRAY

檢索快速鍵的陣列。您能明確地傳送該訊息或用 [Editor\_GetAccelArray](../macro/editor_getaccelarray) 內嵌函式。

```cpp
EE_GET_ACCEL_ARRAY
wParam = (UINT) nBufSize;
lParam = (ACCEL*) pAccel;
```

## 參數

`nBufSize`

指定接收快速鍵陣列的緩衝區的大小，以 ACCEL 結構的數目表示。如果此值小於必需的大小，則不會複製任何內容。如果此值為 0，`pAccel` 可以是 NULL。

`pAccel`

指定指標指向接收 ACCEL 結構陣列的緩衝區。

## 返回值

返回值是接收快速鍵陣列所需的緩衝區大小，以 ACCEL 結構的數目表示。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
