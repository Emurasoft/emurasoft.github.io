# OUTLINE\_ARRAY\_INFO

用于
[Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
内联函数 ( [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) 消息) 中。

```cpp
typedef struct _OUTLINE_ARRAY_INFO {
	int nVersion;
	UINT nFlags;
	INT_PTR nStartLine;
	INT_PTR nCount;
	BYTE* pLevelData;
} OUTLINE_ARRAY_INFO;
```

## 字段

`nVersion`

已保留。必须是 1。

`nFlags`

已保留。必须是 0。

`nStartLine`

指定开始设置大纲级别的逻辑行 (从 0 开始)。

`nCount`

指定多行的行数。

`pLevelData`

指定一个决定大纲级别的字节数组。第一级为 0，最大级别为 31。

## 支持版本

支持 EmEditor 13 或之后的版本。
