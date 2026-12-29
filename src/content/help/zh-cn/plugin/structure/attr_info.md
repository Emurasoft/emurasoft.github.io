# ATTR\_INFO

用于 [EE\_GET\_ATTR](../message/ee_get_attr) 消息。

```cpp
typedef struct _ATTR_INFO {
	size_t cbSize; // in
	POINT_PTR ptLogical; // in
	UINT nFlags; // in
	UINT nAttr; // out
	WCHAR szConfigScope[MAX_CONFIG_NAME]; // out
	WCHAR szConfigDoc[MAX_CONFIG_NAME]; // out
} ATTR_INFO;
```

## 成员

`cbSize`

\[In\] 以字节为单位的数据结构大小。在发送 [EE\_GET\_ATTR](../message/ee_get_attr) 消息之前，把这个成员设为sizeof ( ATTR\_INFO )。

`ptLogical`

\[In\] 用逻辑坐标指定要检索信息的位置。

`nFlags`

\[In\] 指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| AI\_NEED\_CONFIG\_SCOPE | 需要活动文档上指定位置处的配置（范围）名称。 |
| AI\_NEED\_CONFIG\_DOC | 需要为活动文档所选的配置名称。 |
| AI\_NEED\_ATTR\_SUB | 需要指定位置处的属性 (nAttr)。 |
| AI\_NEED\_ALL | 需要以上全部信息。 |

`nAttr`

\[Out\] 该成员包含下列值之一。

| 值 | 含义 |
| --- | --- |
| ATTR\_NONE | 标准文本。 |
| ATTR\_COMMENT | 一个注释。 |
| ATTR\_DOUBLE\_QUOTE | 在双引号内。 |
| ATTR\_SINGLE\_QUOTE | 在单引号内。 |
| ATTR\_TAG | 在一个标签内。 |

`szConfigScope`

\[In, Out\] 如果 nFlags 包含 AI\_NEED\_CONFIG\_SCOPE，该成员包含活动文档上指定位置处的配置（范围）名称。每次调用之前，请将该成员设置为空字符串。否则，可能会保留旧的文本。

`szConfigDoc`

\[Out\] 如果 nFlags 包含 AI\_NEED\_CONFIG\_DOC，该成员包含为活动文档所选的配置名称。

## 版本

支持 EmEditor 9.00 或之后的版本。
