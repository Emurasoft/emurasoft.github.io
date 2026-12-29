# SEL\_INFO

用於
[Editor\_GetMultiSel](../macro/editor_getmultisel)
內嵌函式 ( [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 訊息) 以及 [Editor\_SetMultiSel](../macro/editor_setmultisel) 內嵌函式 ( [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 訊息)。

```cpp
typedef struct _SEL_INFO {
	size_t cbSize;
	POINT_PTR ptStart;
	POINT_PTR ptEnd;
	POINT_PTR ptCaret;
} SEL_INFO;
```

## 欄位

`cbSize`

必須指定 sizeof( SEL\_INFO )。

`ptStart`

指定所選內容的開始位置。

`ptEnd`

指定所選內容的結束位置。

`ptCaret`

指定所選內容的游標位置。設定選取範圍時，它必須是從 `ptStart` 到 `ptEnd` 的位置。

位置是邏輯座標 (POS\_LOGICAL\_W)，從 0 開始。

## 支援版本

支援 EmEditor 13 或之後的版本。`cbSize` 和 `ptCaret` 欄位是在 EmEditor 20.2 中新增的。
