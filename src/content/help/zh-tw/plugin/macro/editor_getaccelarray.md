# Editor\_GetAccelArray

檢索快速鍵的陣列。您能直接用該內嵌函式或明確地發送 [EE\_GET\_ACCEL\_ARRAY](../message/ee_get_accel_array) 消息。

```cpp
UINT Editor_GetAccelArray( HWND hwnd, ACCEL* pAccel, UINT nBufSize );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufSize`

在會檢索快速鍵數列的 ACCEL 中，指定緩衝區的大小。

`pAccel`

指定指標至檢索 ACCEL 結構數列的緩衝區。

## 返回值

返回值是在用來接收快速鍵數列的 ACCEL 中的緩衝區大小。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
