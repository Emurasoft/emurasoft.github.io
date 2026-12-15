# REARRANGE\_COLUMNS\_INFO

用於 [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 消息中。

```cpp
typedef struct _REARRANGE_COLUMNS_INFO {
	UINT cbSize;
	UINT nColumnArraySize;
	const int* piColumn;
} REARRANGE_COLUMNS_INFO;
```

## 欄位

`cbSize`

指定 sizeof( REARRANGE\_COLUMNS\_INFO )。

`nColumnArraySize`

指定在 `piColumn` 欄位中指定的欄數。

`piColumn`

指定一個整數陣列，指示要重新排列的欄的順序。例如，"0, 2, 4" 表示結果將包括原始 CSV 文檔的第一欄、第三欄和第五欄。

## 版本

支援 EmEditor Professional v22.1 或之後的版本。
