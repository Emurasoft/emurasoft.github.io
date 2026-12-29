# SEL\_INFO

Used by
[Editor\_GetMultiSel](../macro/editor_getmultisel)
inline function ( [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) message) and [Editor\_SetMultiSel](../macro/editor_setmultisel) inline function ( [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) message).

```cpp
typedef struct _SEL_INFO {
	size_t cbSize;
	POINT_PTR ptStart;
	POINT_PTR ptEnd;
	POINT_PTR ptCaret;
} SEL_INFO;
```

## Fields

`cbSize`

Must specify sizeof( SEL\_INFO ).

`ptStart`

Specifies the starting position of the selection.

`ptEnd`

Specifies the ending position of the selection.

`ptCaret`

Specifies the cursor position of the selection. When you set a selection, this must be a position from `ptStart` to `ptEnd`.

The positions are logical coordinates (POS\_LOGICAL\_W) and begin at 0.

## Version

Supported on Version 13 or later. The `cbSize` and `ptCaret` fields were added in Version 20.2.
