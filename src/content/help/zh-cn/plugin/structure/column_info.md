# COLUMN\_INFO

用于 [SORT\_INFO 结构](sort_info)。

```cpp
typedef struct _COLUMN_INFO {
	int iCol;
	UINT nFlags;
} COLUMN_INFO;
```

## 字段

`iCol`

指定要排序的列的索引，从零开始；如果要按整行排序，则指定 -1。如果在 [SORT\_INFO 结构](sort_info) 的 `nFlags` 字段中指定了 SORT\_COLUMNS，则此字段指定用其单元格对列进行排序的逻辑行号，从零开始。

`nFlags`

指定下列值的组合。

| 值 | 含义 |
| --- | --- |
| SORT\_ASCEND | 按升序排序。 |
| SORT\_DESCEND | 按降序排序。 |
| SORT\_DATE | 排序日期和时间。 |
| SORT\_DELETE\_DUPLICATE | 删除重复行，而不是对行进行排序。 |
| SORT\_IPV4 | 对 IPv4 地址进行排序。支持 Version 18.9 或之后的版本。 |
| SORT\_IPV6 | 对 IPv6 地址进行排序。支持 Version 18.9 或之后的版本。 |
| SORT\_LENGTH | 按文本长度排序。 |
| SORT\_NUM | 排序数字。 |
| SORT\_OCCURRENCE | 按出现次数排序。 |
| SORT\_RANDOM | 随机排序。 |
| SORT\_REVERSE | 反向排序。支持 Version 19.0 或之后的版本。 |
| SORT\_SIMILARITY | 按与当前行的相似度排序。支持 Version 25.3 或之后的版本。 |
| SORT\_TEXT | 按字母顺序排序文本。 |
| SORT\_WORDS | 按字数排序文本。 |

只能指定一种排序类型（SORT\_TEXT、SORT\_NUM、SORT\_DATE、SORT\_LENGTH、SORT\_WORDS、SORT\_OCCURRENCE、SORT\_RANDOM、SORT\_REVERSE、SORT\_SIMILARITY、SORT\_IPV4 和 SORT\_IPV6）。

## 版本

支持 EmEditor Professional Version 16.4 或之后的版本。
