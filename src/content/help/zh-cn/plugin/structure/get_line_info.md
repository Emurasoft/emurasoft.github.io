# GET\_LINE\_INFO

用于 [Editor\_GetLineA](../macro/editor_getlinea)
和 [Editor\_GetLineW](../macro/editor_getlinew)
内联函数 ( [EE\_GET\_LINEA](../message/ee_get_linea) 和
[EE\_GET\_LINEW](../message/ee_get_linew) 消息) 中。

```cpp
typedef struct _GET_LINE_INFO {
	UINT_PTR cch;
	UINT flags;
	UINT_PTR yLine;
	BYTE byteCrLf;
	HEEDOC hDoc;
} GET_LINE_INFO;
```

## 字段

`cch`

指定接收文本的缓冲区的大小，包括终止空字符。对于 [Editor\_GetLineA](../macro/editor_getlinea) 内联函数 ( [EE\_GET\_LINEA](../message/ee_get_linea) 消息)，以字节为单位；对于 [Editor\_GetLineW](../macro/editor_getlinew) 内联函数 ( [EE\_GET\_LINEW](../message/ee_get_linew) 消息)，以字符为单位。如果指定为零，返回值是缓冲区所需的大小，单位相同。

`flags`

该参数的低位字是一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_LOGICAL | 指定 `yLine` 字段使用逻辑坐标。 |
| FLAG\_WITH\_CRLF | 在文本中添加该行的换行符。在 Version 26.5.3 及更早的版本中，如果未指定 FLAG\_LOGICAL，文档的最后一行也会添加 CR+LF。 |
| FLAG\_GET\_CRLF\_BYTE | 指示用表示换行符的标志填充 `byteCrLf` 字段。FLAG\_LOGICAL 同样必须被指定。支持 Version 10.00 或之后的版本。 |

该参数的高位字为目标文档的标签页的索引。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。应在标志的较高位字处指定从 1 开始的索引。如果在标志的较高位字处指定 0，则当前的活动文档将成为目标。如果在标志的较高位字处指定了 USE\_HDOC，则 `hDoc` 字段指定目标文档的句柄。

`yLine`

指定要检索的文本的行号（从零开始）。该行必须存在。请先将其与 [Editor\_GetLines](../macro/editor_getlines) 的返回值进行比较：返回值并不总能表明该行不存在。

`byteCrLf`

接收表示指定行的换行符的标志。仅当在 `flags` 字段中同时指定 FLAG\_LOGICAL 和 FLAG\_GET\_CRLF\_BYTE 时，才使用此字段。它会是下列值之一。

| 值 | 含义 |
| --- | --- |
| 0 | CR+LF 或文件末尾。 |
| FLAG\_CR\_ONLY | 仅 CR。 |
| FLAG\_LF\_ONLY | 仅 LF。 |
| FLAG\_COL\_CONT | 没有换行符。该行是延续到下一行的超长行。支持 Version 20.5 或之后的版本。 |

`hDoc`

指定目标文档的句柄。只有在 `flags` 字段的较高位字处指定了 USE\_HDOC 时，才使用该字段。
