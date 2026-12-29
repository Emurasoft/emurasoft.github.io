# UNPIVOT\_INFO

用于 [EE\_UNPIVOT](../message/ee_unpivot) 消息中。

```cpp
typedef struct _UNPIVOT_INFO {
	UINT cbSize;
	UINT nFlags;
	LPCWSTR pszSelect;
	LPCWSTR pszAttrLabel;
	LPCWSTR pszValueLabel;
	int nFooter;
} UNPIVOT_INFO;
```

## 字段

`cbSize`

指定 sizeof( UNPIVOT\_INFO )。

`nFlags`

不使用。必须为 0。

`pszSelect`

指定用于选择要逆透视的列的字符串。例如，"2-5", "3-", "1,3,5"。此字段不能为空。列号从 1 开始。也可以指定列的标题。

`pszAttrLabel`

指定要创建的属性列的标题标签。标签必须少于 MAX\_TOTAL\_LABEL (80) 个字符。

`pszValueLabel`

指定要创建的值列的标题标签。标签必须少于 MAX\_TOTAL\_LABEL (80) 个字符。

`nFooter`

指定页脚中的行数。页脚行不会被转换，并且会从文档中删除。

## 版本

支持 EmEditor Professional 21.4 或之后的版本。
