# OUTLINE\_ARRAY\_INFO

用於
[Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
內嵌函式 ( [EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) 訊息) 中。

```cpp
typedef struct _OUTLINE_ARRAY_INFO {
	int nVersion;
	UINT nFlags;
	INT_PTR nStartLine;
	INT_PTR nCount;
	BYTE* pLevelData;
} OUTLINE_ARRAY_INFO;
```

## 欄位

`nVersion`

已保留。必須是 1。

`nFlags`

已保留。必須是 0。

`nStartLine`

指定開始設定大綱級別的邏輯行 (從 0 開始)。

`nCount`

指定多行的行數。

`pLevelData`

指定一個決定大綱級別的位元組陣列。第一個級別為 0，最大級別為 31。

## 支援版本

支援 EmEditor 13 或之後的版本。
