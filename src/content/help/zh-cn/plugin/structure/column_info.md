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

指定要排序的列。

`nFlags`

指定下列值的组合。

|     |     |
| --- | --- |
| SORT\_ASCEND | 按升序排序。 |
| SORT\_DESCEND | 按降序排序。 |
| SORT\_DATE | 排序日期和时间。 |
| SORT\_LENGTH | 按文本长度排序。 |
| SORT\_NUM | 排序数字。 |
| SORT\_OCCURRENCE | 按出现次数排序。 |
| SORT\_TEXT | 按字母顺序排序文本。 |
| SORT\_WORDS | 按字数排序文本。 |

## 版本

支持 EmEditor Professional Version 16.4 或之后的版本。
