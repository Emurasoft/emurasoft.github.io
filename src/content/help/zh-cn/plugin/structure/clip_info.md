# CLIP\_INFO

用于 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 消息。

```cpp
typedef struct _CLIP_INFO {
	size_t cbSize;
	LPWSTR pszBuf;
	UINT cchBuf;
	UINT iPos;
	UINT nAction;
	UINT nFlags;
} CLIP_INFO;
```

## 成员

`cbSize`

以字节为单位的数据结构大小。在发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 消息之前，把这个成员设为sizeof( CLIP\_INFO )。

`pszBuf`

指定接收文本的缓冲区，或要插入的文本。

`cchBuf`

指定以字符为单位的缓冲区大小，包括终止空字符。使用 CI\_GET\_CLIP 时，如果为 0，则只返回所需的大小，并且 `pszBuf` 可以为 NULL。如果缓冲区太小，无法容纳剪贴板记录中的项，则不会复制文本。

`iPos`

指定剪贴板历史记录中的一个位置。当 `nAction` 指定 CI\_GET\_CLIP 时，如果指定了 (UINT)-1，会检索实际的剪贴板内容而不是从剪贴板记录中获取。如果剪贴板记录为空，返回值为 -1。

`nAction`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| CI\_GET\_CLIP | 在剪贴板历史记录中的指定位置处检索文本。 |
| CI\_INSERT\_CLIP | 在剪贴板历史记录中的指定位置处插入文本。 |
| CI\_REMOVE\_CLIP | 在剪贴板历史记录中的指定位置处删除文本。 |
| CI\_GET\_CLIP\_POS | 在剪贴板历史记录中检索当前位置。 |
| CI\_SET\_CLIP\_POS | 在剪贴板历史记录中设置当前位置。 |
| CI\_ROTATE\_CLIP | 轮换剪贴板历史记录。如果 `iPos` 为正数，第一项移动到末尾。如果 `iPos` 为负数 (例如 (UINT)-1)，最后一项移动到开头。在 26.5.3 及更早的版本中，CI\_ROTATE\_CLIP 会损坏被移动条目的文本。请改用 CI\_MOVE\_CLIP。 |
| CI\_MOVE\_CLIP | 把剪贴板历史记录中的指定位置移动到另一个位置。支持 Version 20.1 或之后的版本。 |
| CI\_GET\_CLIP\_TYPE | 不检索文本，而在 `nFlags` 字段中检索指定位置处的剪贴板格式。支持 Version 22.0 或之后的版本。 |
| CI\_CLIP\_AVAILABLE | 如果剪贴板历史记录中的指定位置处有文本可用，则返回 TRUE。如果 `nFlags` 包括 CI\_FLAG\_HTML，则在有 HTML 文本可用时返回 TRUE。如果该位置不存在，则返回 -1，因此请将返回值与 TRUE 进行比较。支持 Version 21.0 或之后的版本。 |

`nFlags`

当 nAction 是 CI\_INSERT\_CLIP 时，这个值指定要插入的文本的格式。当 nAction 是 CI\_REMOVE\_CLIP 时，要删除该项，请指定 SEL\_TYPE\_CHAR。SEL\_TYPE\_LINE 或 SEL\_TYPE\_BOX 会把该格式的项改为普通文本，而不会删除该项。当 nAction 是 CI\_GET\_CLIP 或 CI\_GET\_CLIP\_TYPE 时，这个值被实际的剪贴板格式所填充。当 nAction 是 CI\_MOVE\_CLIP 时，这个值则是目标位置。不然的话，除了下面列出的标志之外，这个值必须是零。如果需要格式，它会是下列值之一。

| 值 | 含义 |
| --- | --- |
| SEL\_TYPE\_CHAR | 剪贴板格式是标准文本。 |
| SEL\_TYPE\_LINE | 剪贴板格式是文本行。 |
| SEL\_TYPE\_BOX | 剪贴板格式是文本的垂直选区。 |
| SEL\_TYPE\_CELL | 剪贴板格式是 CSV 文档的单元格。 |
| SEL\_TYPE\_TSV | 剪贴板中有从 Excel 等电子表格程序复制的单元格。仅当 `iPos` 为 (UINT)-1 时才返回此值。 |

除了 nAction 是 CI\_MOVE\_CLIP 的情况外，下列值能与该字段组合。

| 值 | 含义 |
| --- | --- |
| CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP | 防止当前真正的剪贴板上的内容被剪贴板历史记录所替换。 |
| CI\_FLAG\_HTML | 当 nAction 是 CI\_GET\_CLIP 时，检索 HTML 文本而不是纯文本；当 nAction 是 CI\_CLIP\_AVAILABLE 时，检查 HTML 文本。支持 Version 21.0 或之后的版本。当 `iPos` 为 (UINT)-1 时，此标志不会检索 HTML 文本。 |

## 版本

支持 EmEditor 9.00 或之后的版本。
