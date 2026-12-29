# GREP\_INFOW

用于 [Editor\_FindInFilesW 内联函数](../macro/editor_findinfilesw)，
[Editor\_ReplaceInFilesW 内联函数](../macro/editor_replaceinfilesw) ( [EE\_FIND\_IN\_FILESW 消息](../message/ee_find_in_filesw)， [EE\_REPLACE\_IN\_FILESW 消息](../message/ee_replace_in_filesw))。此结构已过时。新插件应使用 [GREP\_INFO\_EX 结构](grep_info_ex)。

```cpp
typedef struct _GREP_INFOW {
	size_t cbSize;
	UINT nCP;
	UINT nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	LPCWSTR pszPath;
	LPCWSTR pszBackupPath;
	LPCWSTR pszFilesToIgnore;
} GREP_INFOW;
```

## 字段

`cbSize`

指定 sizeof(GREP\_INFOW)。

`nCP`

按文件被打开的方式指定一个代码页。如果为 0，则使用每个文件的配置中指定的编码。

| 值 | 含义 |
| --- | --- |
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
| CODEPAGE\_DETECT\_UNICODE | 检测 Unicode。能与另一个值进行组合。 |
| CODEPAGE\_DETECT\_UTF8 | 检测 UTF-8。能与另一个值进行组合。 |
| CODEPAGE\_DETECT\_CHARSET | 检测 HTML/XML Charset。能与另一个值进行组合。 |
| CODEPAGE\_DETECT\_ALL | 检测所有代码页。能与另一个值进行组合。 |

`nFlags`

指定一个下列值的组合:

| 值 | 含义 |
| --- | --- |
| FLAG\_FIND\_CASE | 区分大小写。 |
| FLAG\_FIND\_ESCAPE | 使用转义序列。不能与 FLAG\_FIND\_REG\_EXP 联用。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 搜索结果仅显示文件名，而包含搜索字符串的整行将不显示为结果。不能与 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 联用。 |
| FLAG\_FIND\_IGNORE\_FILES | 忽略用 `pszFilesToIgnore` 指定的文件或文件夹。 |
| FLAG\_FIND\_LINE\_ONLY | 搜索结果仅显示包含搜索字符串的整行。不能与 FLAG\_FIND\_FILENAMES\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 联用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 搜索结果仅显示匹配的字符串。不能与 FLAG\_FIND\_FILENAMES\_ONLY 或 FLAG\_FIND\_LINE\_ONLY 联用。 |
| FLAG\_FIND\_ONLY\_WORD | 匹配整个单词。 |
| FLAG\_FIND\_RECURSIVE | 在指定路径的子文件夹中搜索。 |
| FLAG\_FIND\_SAVE\_HISTORY | 在历史记录中保存搜索过的字符串。 |
| FLAG\_FIND\_REG\_EXP | 使用正则表达式。不能与 FLAG\_FIND\_ESCAPE 联用。 |
| FLAG\_FIND\_OPEN\_DIRECT | 直接打开包含指定字符串的文档。不能与 FLAG\_FIND\_OPEN\_FILTER 或 FLAG\_FIND\_OUTPUT 联用。 |
| FLAG\_FIND\_OPEN\_FILTER | 直接打开包含指定字符串的文档，并且把指定字符串设为筛选器。不能与 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OUTPUT 联用。 |
| FLAG\_FIND\_OUTPUT | 在输出栏中以列表形式显示“在文件中查找”的结果。不能与 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER 联用。 |
| FLAG\_REPLACE\_BACKUP | 保存备份。不能与 FLAG\_REPLACE\_KEEP\_OPEN 联用。 |
| FLAG\_REPLACE\_KEEP\_OPEN | 保持修改过的文件为打开状态。不能与 FLAG\_REPLACE\_BACKUP 联用。 |
| FLAG\_FIND\_IGNORE\_BINARY | 忽略二进制文件。 |
| FLAG\_FIND\_SHOW\_IGNORED | 在结果中显示被忽略的文件。 |
| FLAG\_FIND\_FILE\_AND\_MATCHED | 搜索结果将显示文件名和匹配的字符串。支持 Version 20.4 或之后的版本。 |
| FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED | 搜索结果将显示文件名、行号和匹配的字符串。支持 Version 20.4 或之后的版本。 |
| FLAG\_FIND\_TRUNCATE | 搜索结果将显示文件名、行号和匹配的行。过长的行将被截断。支持 Version 25.4 或之后的版本。 |

`pszFind`

指定一个要搜索的字符串。

`pszReplace`

当在文件中替换时，指定一个要用来替换的字符串。

`pszPath`

指定搜索路径。它可以包括通配符，例如 \* 和 ?。

`pszBackupPath`

当在文件中替换时，如果 `nFlags` 包括 FLAG\_REPLACE\_BACKUP，则指定备份文件夹。

`pszFilesToIgnore`

如果 `nFlags` 包括 FLAG\_FIND\_IGNORE\_FILES，指定要忽略的文件或文件夹名称。它能包括通配符，例如 \* 和 ?。要指定多个文件，用分号 (;) 来区分它们。

## 支持版本

支持 EmEditor 4.02 或之后的版本。
