# SEL\_INFO

用於
[Editor\_GetMultiSel](../macro/editor_getmultisel)
內嵌函式 ( [EE\_GET\_MULTI\_SEL](../../plugin/message/ee_get_multi_sel) 消息)。

```cpp
typedef struct _SEL_INFO {
	size_t cbSize;
	POINT_PTR ptStart;
	POINT_PTR ptEnd;
	POINT_PTR ptCaret;
} SET_INFO;
```

## 欄位

`cbSize`

必須指定 sizeof( SEL\_INFO )。

`ptStart`

指定所選內容的開始位置。

`ptEnd`

指定所選內容的結束位置。

`ptCaret`

指定所選內容的游標位置。

## 支持版本

支持 EmEditor 13 或之後的版本。
