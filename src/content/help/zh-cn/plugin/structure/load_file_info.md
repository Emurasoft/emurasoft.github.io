# LOAD\_FILE\_INFO\_EX

用于 [Editor\_LoadFileA](../macro/editor_loadfilea)
和 [Editor\_LoadFileW](../macro/editor_loadfilew)
内联函数 ( [EE\_LOAD\_FILEA](../message/ee_load_filea) 和
[EE\_LOAD\_FILEW](../message/ee_load_filew) 消息)，以及 [Editor\_InsertFileA](../macro/editor_insertfilea)
和 [Editor\_InsertFileW](../macro/editor_insertfilew)
内联函数 ( [EE\_INSERT\_FILEA](../message/ee_insert_filea) 和
[EE\_INSERT\_FILEW](../message/ee_insert_filew) 消息) 中。

```cpp
typedef struct _LOAD_FILE_INFO_EX {
	size_t cbSize;
	UINT nCP;
	BOOL bDetectUnicode;
	BOOL bDetectAll;
	BOOL bDetectCharset;
	BOOL bDetectUTF8;
	UINT nFlags;
} LOAD_FILE_INFO_EX;
```

[EE\_LOAD\_FILEA](../message/ee_load_filea) 和 [EE\_LOAD\_FILEW](../message/ee_load_filew) 消息也接受 LOAD\_FILE\_INFO\_EX\_V2 结构，该结构增加了初始光标位置。

```cpp
typedef struct _LOAD_FILE_INFO_EX_V2 {
	size_t cbSize;
	UINT nCP;
	BOOL bDetectUnicode;
	BOOL bDetectAll;
	BOOL bDetectCharset;
	BOOL bDetectUTF8;
	UINT nFlags;
	INT_PTR xCursor;
	INT_PTR yCursor;
} LOAD_FILE_INFO_EX_V2;
```

## 字段

`cbSize`

必须是 sizeof(LOAD\_FILE\_INFO\_EX)，或者要使用 `xCursor` 和 `yCursor` 字段时为 sizeof(LOAD\_FILE\_INFO\_EX\_V2)。

`nCP`

按文件被打开的方式指定一个代码页。

| 值 | 含义 |
| --- | --- |
| CODEPAGE\_CONFIG | 使用与打开的文件相关联的配置中指定的文件编码。 |
| CODEPAGE\_ANSI | 标准 ANSI |
| CODEPAGE\_UNICODE | Unicode little endian |
| CODEPAGE\_UNICODE\_BIGENDIAN | Unicode big endian |
| CODEPAGE\_UTF8 | UTF-8 |
| CODEPAGE\_UTF7 | UTF-7 |
| CODEPAGE\_932 | 日文 Shift JIS |
| CODEPAGE\_JIS | 日文 JIS |
| CODEPAGE\_EUC | 日文 EUC |
| CODEPAGE\_AUTO\_SJIS\_JIS | 检测日文 Shift JIS 和 JIS。 |
| CODEPAGE\_AUTO\_SJIS\_JIS\_EUC | 检测日文 Shift JIS、JIS 和 EUC。 |
| 其他 | 你能通过系统使用的所有代码页。 |

`bDetectUnicode`

如果 TRUE，Unicode 会被侦测。

`bDetectAll`

如果 TRUE，所有代码页会被侦测。

`bDetectCharset`

如果 TRUE，HTML/XML Charset 会被侦测。

`bDetectUTF8`

如果 TRUE，UTF-8 会被侦测。

`nFlags`

指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| LFI\_ALLOW\_ASYNC\_OPEN | 允许异步打开一个文件。 |
| LFI\_ALLOW\_NEW\_WINDOW | 在新标签页或新窗口中打开该文件。如果没有此标志，该文件会取代活动文档；如果活动文档已修改，EmEditor 会询问用户是否保存。 |
| LFI\_USE\_DISK\_MODE | 打开文件时使用基于磁盘的模式。支持 Version 17.8 或之后的版本。在 Version 22.5 及更早版本的 `plugin.h` 中，名称为 LFI\_USE\_TEMP\_FILE。 |
| LFI\_DONT\_USE\_DISK\_MODE | 打开文件时不使用基于磁盘的模式。如果既没有指定 LFI\_USE\_DISK\_MODE 也没有指定 LFI\_DONT\_USE\_DISK\_MODE，EmEditor 会根据要打开的文件大小自动选择使用基于磁盘的模式。支持 Version 17.8 或之后的版本。在 Version 22.5 及更早版本的 `plugin.h` 中，名称为 LFI\_DONT\_USE\_TEMP\_FILE。 |
| LFI\_DONT\_ADD\_RECENT | 不将文件路径添加到最近的文件列表中。支持 Version 21.7 或之后的版本。 |

`xCursor`

仅限 LOAD\_FILE\_INFO\_EX\_V2。指定打开文件后放置光标的列 (逻辑坐标，从 0 开始)。如果要保留默认光标位置，请为 `xCursor` 和 `yCursor` 都指定 INT\_MIN。

`yCursor`

仅限 LOAD\_FILE\_INFO\_EX\_V2。指定打开文件后放置光标的行 (逻辑坐标，从 0 开始)。
