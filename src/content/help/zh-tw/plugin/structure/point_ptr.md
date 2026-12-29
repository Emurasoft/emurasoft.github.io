# POINT\_PTR

用來指定一個點的位置。在 32 位元的外掛程式中，POINT\_PTR 與 POINT 結構相同。在 64 位元外掛程式中，每一個欄位從 32 位元整數被延伸到 64 位元整數。

```cpp
typedef struct tagPOINT_PTR {
	LONG_PTR x;
	LONG_PTR y;
} POINT_PTR, *PPOINT_PTR;
```

## 欄位

`x`

指定一個 x 軸值。

`y`

指定一個 y 軸值。
