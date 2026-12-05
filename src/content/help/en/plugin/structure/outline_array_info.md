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
} SET_INFO;
```

## Fields

`nVersion`

Reserved. Must be 1.

`nFlags`

Reserved. Must be 0.

`nCount`

Specifies the number of multiple lines.

`pLevelData`

Specifies an array of BYTE that specifies the outline levels.

## Version

Supported in Version 13 or later.
