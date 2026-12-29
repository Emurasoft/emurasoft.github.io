# GET\_COLOR\_INFO

用于 [EE\_GET\_COLOR](../message/ee_get_color) 消息。

```cpp
typedef struct _GET_COLOR_INFO {
	UINT cbSize;
	BOOL bFind;
	UINT nIndex;
	COLORREF clrText;
	COLORREF clrBack;
	int nAttr;
} GET_COLOR_INFO;
```

## 字段

`cbSize`

\[In\] 以字节为单位的数据结构大小。在发送 [EE\_GET\_COLOR](../message/ee_get_color) 消息之前，把该成员设为 sizeof( GET\_COLOR\_INFO )。

`bFind`

\[in\] 指定 TRUE 如果检索查找的颜色，或 FALSE 如果检索其他部分的颜色。

`nIndex`

\[in\] 指定要检索颜色的索引。如果 bFind 是 FALSE，索引必须小于 MAX\_SMART\_COLOR。如果 bFind 是 TRUE，索引 0 表示查找的颜色，1 或更大的索引表示高亮显示的搜索字符串的颜色。

`clrText`

\[out\] 该成员包含文本颜色在从 [EE\_GET\_COLOR](../message/ee_get_color) 消息返回后。该值可以是一个颜色的 RGB 值或下列的值之一。

| 值 | 含义 |
| --- | --- |
| DEFAULT\_COLOR | 使用 Windows 系统颜色。 |
| TRANSPARENT\_COLOR | 颜色是透明的。 |

`clrBack`

\[out\] 该成员包含背景颜色在从 [EE\_GET\_COLOR](../message/ee_get_color) 消息返回后。该值可以是一个颜色的 RGB 值或下列的值之一。

| 值 | 含义 |
| --- | --- |
| DEFAULT\_COLOR | 使用 Windows 系统颜色。 |
| TRANSPARENT\_COLOR | 颜色是透明的。 |

`nAttr`

\[out\] 该成员包含样式在从 [EE\_GET\_COLOR](../message/ee_get_color) 消息返回后。该值可以是一个颜色的 RGB 值或下列的值之一。

| 值 | 含义 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 字体为标准。 |
| SMART\_COLOR\_FONT\_UNDERLINE | 字体带下划线。 |
| SMART\_COLOR\_FONT\_BOLD | 字体是粗体。 |
| SMART\_COLOR\_FONT\_ITALIC | 字体是斜体。 |
| SMART\_COLOR\_FONT\_WIGGLY | 字体弯曲。 |
| SMART\_COLOR\_FONT\_DOTTED | 如果是行，指定的行带虚线。 |
| SMART\_COLOR\_FONT\_THICK\_LINE | 如果是行，指定的行为粗线。 |

## 支持版本

支持 EmEditor 14.4 或之后的版本。
