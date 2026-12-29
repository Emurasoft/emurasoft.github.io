# SEL\_INFO

用于
[Editor\_GetMultiSel](../macro/editor_getmultisel)
内联函数 ( [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 消息) 和 [Editor\_SetMultiSel](../macro/editor_setmultisel) 内联函数 ( [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 消息)。

```cpp
typedef struct _SEL_INFO {
	size_t cbSize;
	POINT_PTR ptStart;
	POINT_PTR ptEnd;
	POINT_PTR ptCaret;
} SEL_INFO;
```

## 字段

`cbSize`

必须指定 sizeof( SEL\_INFO )。

`ptStart`

指定所选内容的开始位置。

`ptEnd`

指定所选内容的结束位置。

`ptCaret`

指定所选内容的光标位置。设置选区时，它必须是从 `ptStart` 到 `ptEnd` 之间的位置。

位置是逻辑坐标 (POS\_LOGICAL\_W)，从 0 开始。

## 支持版本

支持 EmEditor 13 或之后的版本。`cbSize` 和 `ptCaret` 字段是在 EmEditor 20.2 中添加的。
