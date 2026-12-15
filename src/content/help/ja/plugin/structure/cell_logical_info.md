# CELL\_LOGICAL\_INFO

EI\_CELL\_TO\_LOGICAL または EI\_LOGICAL\_TO\_CELL を指定した [EE\_INFO メッセージ](../message/ee_info)で使用します。

```cpp
typedef struct _CELL_LOGICAL_INFO
{
	POINT_PTR ptLogical;
	int iCsvColumn;
} CELL_LOGICAL_INFO;
```

## フィールド

`ptLogical`

EI\_CELL\_TO\_LOGICAL で使用する場合、`y` メンバーに論理行を指定すると、このフィールドはセルの先頭の論理位置を受け取ります。EI\_LOGICAL\_TO\_CELL で使用する場合、論理位置を指定します。

`iCsvColumn`

EI\_CELL\_TO\_LOGICAL で使用する場合、列のインデックスを 0 から始まる値で指定します。EI\_LOGICAL\_TO\_CELL で使用する場合、論理位置にある列のインデックスを 0 から始まる値で受け取ります。

## バージョン

Version 20.1 以上で利用できます。
