# OUTLINE\_ARRAY\_INFO

[EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) メッセージ ( [Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
インライン関数) で使用します。

```cpp
typedef struct _OUTLINE_ARRAY_INFO {
	int nVersion;
	UINT nFlags;
	INT_PTR nStartLine;
	INT_PTR nCount;
	BYTE* pLevelData;
} OUTLINE_ARRAY_INFO;
```

## フィールド

`nVersion`

予約済み。1 を指定する必要があります。

`nFlags`

予約済み。0 を指定する必要があります。

`nStartLine`

アウトライン レベルの設定を開始する論理行を 0 から始まる値で指定します。

`nCount`

複数行の行数を指定します。

`pLevelData`

アウトライン レベルを指定する BYTE の配列を指定します。最初のレベルは 0、最大のレベルは 31 です。

## バージョン

Version 13 以上で利用できます。
