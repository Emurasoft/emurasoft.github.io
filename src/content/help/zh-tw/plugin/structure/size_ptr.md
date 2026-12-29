# SIZE\_PTR

用來指定一個大小。在 32 位元外掛程式中，SIZE\_PTR 與 SIZE 結構相同。在 64 位元外掛程式中，每一個欄位都從 32 位元整數被延伸到 64 位元整數。

```cpp
typedef struct tagSIZE_PTR {
	LONG_PTR cx;
	LONG_PTR cy;
} SIZE_PTR, *PSIZE_PTR;
```

## 欄位

`cx`

指定寬度。

`cy`

指定高度。
