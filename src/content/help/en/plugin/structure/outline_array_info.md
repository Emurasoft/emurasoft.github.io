# OUTLINE\_ARRAY\_INFO

Used by
[Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
inline function ( [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) message).

```cpp
typedef struct _OUTLINE_ARRAY_INFO {
	int nVersion;
	UINT nFlags;
	INT_PTR nStartLine;
	INT_PTR nCount;
	BYTE* pLevelData;
} OUTLINE_ARRAY_INFO;
```

## Fields

`nVersion`

Reserved. Must be 1.

`nFlags`

Reserved. Must be 0.

`nStartLine`

Specifies the zero-based logical line where the outline levels start to be set.

`nCount`

Specifies the number of multiple lines.

`pLevelData`

Specifies an array of BYTE that specifies the outline levels. The first level is 0, and the maximum level is 31.

## Version

Supported in Version 13 or later.
