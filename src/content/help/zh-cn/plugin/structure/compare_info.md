# COMPARE\_INFO

用于 [EE\_COMPARE](../message/ee_compare) 消息。

```cpp
typedef struct _COMPARE_INFO {
	UINT cbSize;
	UINT flags;
	LPCWSTR pszDocument1;
	LPCWSTR pszDocument2;
	LPCWSTR pszResultFileName;
} COMPARE_INFO;
```

## 字段

`cbSize`

指定结构的大小，sizeof( COMPARE\_INFO )。

`flags`

指定以下值的组合。

| 值 | 含义 |
| --- | --- |
| COMPARE\_GENERATE\_REPORT | 生成一个报告文件。必须在 `pszResultFileName` 中指定路径名称。如果两个文档相同，则不会创建报告文件。 |
| COMPARE\_IGNORE\_CASE | 忽略大小写。 |
| COMPARE\_IGNORE\_COMMENT | 忽略配置标记为注释的文本。 |
| COMPARE\_IGNORE\_CRLF | 忽略换行符的差异。 |
| COMPARE\_IGNORE\_EMBEDDED\_SPACE | 忽略一行中第一个和最后一个非空白字符之间的空格。 |
| COMPARE\_IGNORE\_ENCODING | 忽略编码差异。 |
| COMPARE\_IGNORE\_LEAD\_SPACE | 忽略一行中第一个非空白字符之前的空格。 |
| COMPARE\_IGNORE\_TRAIL\_SPACE | 忽略一行中最后一个非空白字符后的空格。 |
| COMPARE\_OPEN\_REPORT | 打开报告文件。必须指定 COMPARE\_GENERATE\_REPORT。 |
| COMPARE\_REPORT\_3\_COL | 使用 3 列格式输出报告。 |
| COMPARE\_REPORT\_DIFF\_ONLY | 仅报告不相同的行。 |
| COMPARE\_QUALITY\_1 | 搜索附近行的最快的方法。 |
| COMPARE\_QUALITY\_2 | 较快的方法。 |
| COMPARE\_QUALITY\_3 | 中等速度。 |
| COMPARE\_QUALITY\_4 | 较精确的方法。 |
| COMPARE\_QUALITY\_5 | 搜索整个文件最精确的方法（有一定的限制）。 |
| COMPARE\_QUICK | 快速比较，不会突出显示差异。此标志不能与除 COMPARE\_QUIET 之外的其他选项结合使用。如果行数不同，返回值为 E\_DIFF。支持 Version 22.2.1 或之后的版本。 |
| COMPARE\_QUIET | 不显示任何输出消息。 |
| COMPARE\_RESET | 重置比较或同步滚动模式并清除比较结果。 |
| COMPARE\_RESET\_AFTER | 在比较和生成报告后重置比较或同步滚动模式，并清除比较结果。还必须指定 COMPARE\_GENERATE\_REPORT。 |
| COMPARE\_RESTORE\_POS | 完成后恢复窗口位置。 |
| COMPARE\_SAVE\_OPTIONS | 将指定的选项保存为比较的默认选项。 |
| COMPARE\_SPLIT\_VERT | 垂直分割窗口以显示文档。支持 Version 21.7 或之后的版本。 |
| COMPARE\_SPLIT\_VIEW\_ONLY | 在拆分窗口中显示两个文档，但不高亮显示差异。支持 Version 21.8 或之后的版本。 |
| COMPARE\_SWAP\_FILES | 交换两个文档的左右位置。 |
| COMPARE\_SWITCH\_NO\_WRAP | 切换到不换行。 |
| COMPARE\_SYNC\_CARET | 同步光标位置。 |
| COMPARE\_SYNC\_SCROLL\_HORZ | 同步水平滚动。 |
| COMPARE\_SYNC\_SCROLL\_ONLY | 显示比较文档但不用高亮显示差异。 |
| COMPARE\_SYNC\_SCROLL\_VERT | 同步垂直滚动。 |
| COMPARE\_TILE\_HORZ | 水平平铺文件。 |
| COMPARE\_TILE\_VERT | 垂直平铺文件。 |

`pszDocument1`

指定用于标识第一个文档的字符串。该值可以是文件名，带完整路径的文件名或一个冒号 (:) 后跟当前组中的文档索引（从 1 开始）。例如，"filename.csv"，"C:\\data\\filename.csv"，或 ":2"。该文档必须已打开。如果 `pszDocument1` 和 `pszDocument2` 都是空字符串，则比较活动文档和在它之前最后处于活动状态的文档。不能指定 NULL。

`pszDocument2`

指定用于标识第二个文档的字符串。该值的格式与 `pszDocument1` 相同。

`pszResultFileName`

如果在 flags 字段指定了 COMPARE\_GENERATE\_REPORT，EmEditor 会用指定的文件名保存比较报告。

## 版本

支持 EmEditor Professional v17.7 或之后的版本。
