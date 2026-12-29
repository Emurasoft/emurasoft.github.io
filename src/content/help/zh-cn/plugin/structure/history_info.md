# HISTORY\_INFO

用于 [EVENT\_HISTORY 事件](../event/index) 中。在快速查看模式下，不会发送此事件。

```cpp
typedef struct _HISTORY_INFO {
	size_t cbSize;
	UINT nFlags;
	POINT_PTR ptTop;
	POINT_PTR ptBottom;
	UINT nChar;
	LPCWSTR pszString;
} HISTORY_INFO;
```

## 成员

`cbSize`

以字节为单位的数据结构大小。在接收 EVENT\_HISTORY 之前，把该成员设为 sizeof( HISTORY\_INFO )。

`nFlags`

指定一个下列值的组合。用 HISTORY\_TYPE\_MASK 屏蔽后的值是操作的类型，例如 HISTORY\_INSERT\_CHAR。也可能设置 plugin.h 中定义的其他 HISTORY\_\* 类型和标志。

| 值 | 含义 |
| --- | --- |
| HISTORY\_INSERT\_CHAR | 插入了一个字符。 |
| HISTORY\_BACK\_SPACE | 按了后退键来移除字符。 |
| HISTORY\_DELETE\_CHAR | 按下删除键来移除字符。 |
| HISTORY\_INSERT\_STRING | 插入了一个字符串。 |
| HISTORY\_DELETE\_STRING | 删除了一个字符串。 |
| HISTORY\_MODIFIED | 在此更改之前，文档已经被修改过。对于键入的字符，不会设置此标志。 |
| HISTORY\_COMBINED | 历史记录事件应与更早之前的事件合并。 |
| HISTORY\_CR\_ONLY | 被移除的字符是仅 CR。 |
| HISTORY\_LF\_ONLY | 被移除的字符是仅 LF。 |
| HISTORY\_SEL\_BOX | 插入的字符串是一个垂直选区。 |
| HISTORY\_INSIDE\_UNDO | 该操作被包含在撤消命令里。 |
| HISTORY\_INSIDE\_REDO | 该操作被包含在重做命令里。 |

对于内部使用的更改，EmEditor 还会发送其他值。请忽略此表中没有的值。

`ptTop`

更改的位置，以逻辑坐标表示，从 0 开始。如果类型是 HISTORY\_INSERT\_CHAR，这是插入的字符之后的位置。如果类型是 HISTORY\_BACK\_SPACE 或 HISTORY\_DELETE\_CHAR，这是被删除的字符原来所在的位置。如果类型是 HISTORY\_INSERT\_STRING，这是插入的字符串的起始位置。如果类型是 HISTORY\_DELETE\_STRING，这是被删除的字符串原来的起始位置。

`ptBottom`

如果类型是 HISTORY\_INSERT\_STRING，这是插入的字符串的结束位置。否则，请不要使用这个成员。

`nChar`

如果类型是 HISTORY\_INSERT\_CHAR，这个成员包含被插入的字符。如果类型是 HISTORY\_BACK\_SPACE 或 HISTORY\_DELETE\_CHAR，这个成员包含被移除的字符。

`pszString`

如果类型是 HISTORY\_DELETE\_STRING，这个成员包含被移除的字符串。如果类型是 HISTORY\_INSERT\_STRING，这个成员可以包含被插入的字符串，但在某些操作中为空。要检索被插入的文本，请使用 `ptTop` 和 `ptBottom`。

该结构不是副本。如果你在事件中更改 `ptTop`（如果类型是 HISTORY\_INSERT\_STRING，则为 `ptBottom`），EmEditor 可能会将光标移动到该位置。如果你不希望这样，请不要更改该结构。

## 版本

支持 EmEditor 9.00 或之后的版本。
