# REARRANGE\_COLUMNS\_INFO

[EE\_REARRANGE\_COLUMNS メッセージ](../message/ee_rearrange_columns) で使用します。

```cpp
typedef struct _REARRANGE_COLUMNS_INFO {
	UINT cbSize;
	UINT nColumnArraySize;
	const int* piColumn;
} REARRANGE_COLUMNS_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ、sizeof( REARRANGE\_COLUMNS\_INFO )を指定します。

`nColumnArraySize`

`piColumn` フィールドに指定する列の数を指定します。

`piColumn`

再配置する列の順番を示す整数の配列を指定します。例えば、「0, 2, 4」は、元の CSV 文書の 1番目、3番目、5番目の列を結果に含めることを示します。

## バージョン

Version 22.1 以上で利用できます。
