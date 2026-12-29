# RUN\_MACRO\_INFO

用于 [EE\_RUN\_MACRO](../message/ee_run_macro) 消息。

```cpp
typedef struct _RUN_MACRO_INFO {
	size_t cbSize;
	LPCWSTR pszMacroFile;
	LPCWSTR pszText;
	UINT nFlags;
	int nDefMacroLang;
	POINT_PTR ptOrgPos;
	POINT_PTR ptCodePos;
	POINT_PTR ptErrorPos;
	HGLOBAL hstrResult;
} RUN_MACRO_INFO;
```

## 成员

`cbSize`

以字节为单位的数据结构大小。在发送 EE\_RUN\_MACRO 消息之前，把该成员设为 sizeof( RUN\_MACRO\_INFO )。

`pszMacroFile`

指定你想要运行的宏文件的路径以及文件名称。

`pszText`

在内存上指定你想要运行的一段宏文本。

`nFlags`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| RUN\_FILE | pszMacroFile 参数有效。 |
| RUN\_TEXT | pszText 参数有效。 |

可以组合下列值。

| 值 | 含义 |
| --- | --- |
| MACRO\_SYNC\_ONLY | 同步执行宏。支持 Version 22.2 或之后的版本。 |

`nDefMacroLang`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | 该宏是 JScript。 |
| MACRO\_LANG\_V8 | 该宏是 V8。支持 Version 22.1 或之后的版本。 |
| MACRO\_LANG\_VBSCRIPT | 该宏是 VBScript。 |
| MACRO\_LANG\_UNKNOWN | 该宏语言未知。 |

`ptOrgPos`

指定宏通过其 `Interface` 对象的 `x` 和 `y` 属性读取的位置（从零开始）。宏获取的值从 1 开始。如果不需要，请指定 { 0, 0 }。

`ptCodePos`

指定宏文本在你的文档中的位置（从零开始）。EmEditor 会将其与错误的位置相加。如果该文本不是文档的一部分，请指定 { 0, 0 }。

`ptErrorPos`

输出。如果返回值是 S\_EDIT\_TEMP，则接收错误的位置（从零开始）。否则，不会更改该值。

`hstrResult`

输出。接收宏所返回的输出字符串的句柄。调用方负责使用 GlobalFree 函数来释放该句柄。

## 版本

支持 EmEditor 9.00 或之后的版本。
