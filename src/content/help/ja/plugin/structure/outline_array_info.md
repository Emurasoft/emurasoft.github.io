# OUTLINE\_ARRAY\_INFO

[EE\_SET\_OUTILNE\_ARRAY](../message/ee_set_outline_array) メッセージ ( [Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
インライン関数) で使用します。

```cpp
typedef struct _OUTLINE_ARRAY_INFO {
	int nVersion;
	UINT nFlags;
	INT_PTR nStartLine;
	INT_PTR nCount;
	BYTE* pLevelData;
} SET_INFO;
```

## フィールド

`nVersion`

予約済み。1 を指定する必要があります。

`nFlags`

予約済み。0 を指定する必要があります。

`nCount`

複数行の行数を指定します。

`pLevelData`

アウトライン レベルを指定する BYTE 配列を指定します。

## バージョン

Version 13 以上で利用できます。
