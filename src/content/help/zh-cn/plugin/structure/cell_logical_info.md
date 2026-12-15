# CELL\_LOGICAL\_INFO

与 EI\_CELL\_TO\_LOGICAL 和 EI\_LOGICAL\_TO\_CELL 一起用于 [EE\_INFO 消息](../message/ee_info)。

```cpp
typedef struct _CELL_LOGICAL_INFO
{
	POINT_PTR ptLogical;
	int iCsvColumn;
} CELL_LOGICAL_INFO;
```

## 字段

`ptLogical`

与 EI\_CELL\_TO\_LOGICAL 一起使用时，`y` 成员指定逻辑行，此字段接收单元格开头的逻辑位置。与 EI\_LOGICAL\_TO\_CELL 一起使用时，指定逻辑位置。

`iCsvColumn`

与 EI\_CELL\_TO\_LOGICAL 一起使用时，指定列的索引 (从 0 开始)。与 EI\_LOGICAL\_TO\_CELL 一起使用时，接收逻辑位置处的列的索引 (从 0 开始)。

## 版本

支持 Version 20.1 或之后的版本。
