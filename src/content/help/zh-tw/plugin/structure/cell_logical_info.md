# CELL\_LOGICAL\_INFO

與 EI\_CELL\_TO\_LOGICAL 和 EI\_LOGICAL\_TO\_CELL 一起用於 [EE\_INFO 消息](../message/ee_info)。

```cpp
typedef struct _CELL_LOGICAL_INFO
{
	POINT_PTR ptLogical;
	int iCsvColumn;
} CELL_LOGICAL_INFO;
```

## 欄位

`ptLogical`

與 EI\_CELL\_TO\_LOGICAL 一起使用時，`y` 成員指定邏輯行，而此欄位接收該儲存格開頭的邏輯位置。與 EI\_LOGICAL\_TO\_CELL 一起使用時，指定邏輯位置。

`iCsvColumn`

與 EI\_CELL\_TO\_LOGICAL 一起使用時，指定欄的索引 (從 0 開始)。與 EI\_LOGICAL\_TO\_CELL 一起使用時，接收該邏輯位置所在欄的索引 (從 0 開始)。

## 版本

支援 Version 20.1 或之後的版本。
