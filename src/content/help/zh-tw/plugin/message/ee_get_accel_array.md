# EE\_GET\_ACCEL\_ARRAY

檢索快捷鍵的陣列。您能明確地傳送該訊息或用 [Editor\_GetAccelArray](../macro/editor_getaccelarray) 內嵌函式。

```cpp
EE_GET_ACCEL_ARRAY
wParam = (UINT) nBufSize;
lParam = (ACCEL*) pAccel;
```

## 參數

`nBufSize`

在會檢索快捷鍵陣列的 ACCEL 中，指定緩衝區的大小。

`pAccel`

指定指標指向檢索 ACCEL 結構陣列的緩衝區。

## 返回值

返回值是在用來接收快捷鍵陣列的 ACCEL 中的緩衝區大小。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
