# ATTR\_INFO

Used by [EE\_GET\_ATTR](../message/ee_get_attr) message.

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

## Members

`cbSize`

\[In\] Size of this data structure, in bytes. Set this member to sizeof( ATTR\_INFO ) before sending the [EE\_GET\_ATTR](../message/ee_get_attr) message.

`ptLogical`

\[In\] Specifies the position in the logical coordinate where information should be retrieved.

`nFlags`

\[In\] Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| AI\_NEED\_CONFIG\_SCOPE | Needs the name of the configuration (scope) at the specified position on the active document. |
| AI\_NEED\_CONFIG\_DOC | Needs the name of the configuration selected for the active document. |
| AI\_NEED\_ATTR\_SUB | Needs the attribute (nAttr) at the specified position. |
| AI\_NEED\_ALL | Needs all the above information. |

`nAttr`

\[Out\] This member contains one of the following values.

| Value | Meaning |
| --- | --- |
| ATTR\_NONE | Normal text. |
| ATTR\_COMMENT | A comment. |
| ATTR\_DOUBLE\_QUOTE | Inside double quotes. |
| ATTR\_SINGLE\_QUOTE | Inside single quotes. |
| ATTR\_TAG | Inside a tag. |

`szConfigScope`

\[In, Out\] This member contains the name of the configuration (scope) at the specified position on the active document if nFlags contains AI\_NEED\_CONFIG\_SCOPE. Set this member to an empty string before every call. Otherwise, the old text can stay.

`szConfigDoc`

\[Out\] This member contains the name of the configuration selected for the active document if nFlags contains AI\_NEED\_CONFIG\_DOC.

## Version

Supported on Version 9.00 or later.
