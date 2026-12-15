# GET\_CELL\_INFO

用于 [Editor\_GetCell](../macro/editor_getcell) 和 [Editor\_SetCell](../macro/editor_setcell)
内联函数 ( [EE\_GET\_CELL](../message/ee_get_cell) 和 [EE\_SET\_CELL](../message/ee_set_cell) 消息) 中。

```cpp
typedef struct _GET_CELL_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	int iColumn;
} GET_CELL_INFO;
```

## 字段

`cch`

与 [Editor\_GetCell](../macro/editor_getcell) 内联函数 ( [EE\_GET\_CELL](../message/ee_get_cell) 消息) 一起使用时，此字段指定缓冲区 (`szString`) 的大小，以字符为单位，包括终止空字符。如果指定为零，则不复制文本。无论此字段是否为零，返回值都是能接收文本的缓冲区所需的大小，以字符为单位。如果 `iColumn` 字段为 -1，则忽略此字段。与 [Editor\_SetCell](../macro/editor_setcell) 内联函数 ( [EE\_SET\_CELL](../message/ee_set_cell) 消息) 一起使用时，不使用此字段。

`flags`

与 Editor\_GetCell 内联函数 (EE\_GET\_CELL 消息) 一起使用时，指定下列值之一。

| 值 | 含义 |
| --- | --- |
| CELL\_INCLUDE\_NONE | 返回的文本不包括加在文本上的双引号或分隔符。 |
| CELL\_INCLUDE\_QUOTES | 返回的文本可以包括加在文本上的双引号，但不包括分隔符。 |
| CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER | 返回的文本可以包括加在文本上的双引号以及分隔符。 |

如果用 Editor\_SetCell 内联函数或 EE\_SET\_CELL 消息，指定下列值之一。

| 值 | 含义 |
| --- | --- |
| CELL\_AUTO\_QUOTE | 查看字符串是否包含分隔符，换行符，或引号，跳过这些字符，必要时添加引号。 |
| CELL\_DONT\_QUOTE | 不做上述过程。 |
| CELL\_ALWAYS\_QUOTE | 总是添加引号。 |

`yLine`

指定要检索或设置的单元格的逻辑行号，从零开始。

`iColumn`

指定要检索或设置的列的索引，从零开始。如果与 Editor\_GetCell 内联函数 (EE\_GET\_CELL 消息) 一起使用时指定 -1，返回值是列数；如果文档不在 CSV 模式下，则为 0。

## 版本

支持 EmEditor Professional 14.7 或之后的版本。
