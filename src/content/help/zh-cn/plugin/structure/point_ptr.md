# POINT\_PTR

用来指定一个点的位置。在 32 位的插件中，POINT\_PTR 与 POINT 结构相同。在 64 位插件中，每一个字段从 32 位整数被延伸到 64 位整数。

```cpp
typedef struct tagPOINT_PTR {
	LONG_PTR x;
	LONG_PTR y;
} POINT_PTR, *PPOINT_PTR;
```

## Fields

`x`

指定一个 x 轴值。

y

指定一个 y 轴值。
