# 编码常数

函数和结构使用数字来表示文件的编码，例如 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 的成员 `nCP`，以及 [EE\_INFO](../message/ee_info) 的命令 `EI_GET_ENCODE` 和 `EI_SET_ENCODE`。 {{win}}

| 常数 | 值 | 编码 |
| --- | --- | --- |
| CODEPAGE\_ANSI | 65536 | [系统默认编码](../../glossary/systemdefaultencoding) |
| CODEPAGE\_UTF16LE | 65537 | Unicode (UTF-16LE) |
| CODEPAGE\_UTF16BE | 65538 | Unicode (UTF-16BE) |
| CODEPAGE\_UTF8 | 65001 | Unicode (UTF-8) |
| CODEPAGE\_UTF7 | 65000 | Unicode (UTF-7) |
| CODEPAGE\_USASCII | 20127 | US-ASCII (us-ascii) |
| CODEPAGE\_BINARY | 65539 | 二进制 (ASCII 视图) |
| CODEPAGE\_HEX | 65540 | 二进制 (十六进制视图) |
| CODEPAGE\_932 | 932 | 日语 (Shift-JIS, shift\_jis) |
| CODEPAGE\_936 | 936 | 简体中文 (gb2312) |
| CODEPAGE\_949 | 949 | 韩语 (ks\_c\_5601-1987) |
| CODEPAGE\_950 | 950 | 繁体中文 (big5) |
| CODEPAGE\_50220 | 50220 | 日语 (JIS, iso-2022-jp) |

你可以使用任何已安装的 Windows 代码页的编号。有关更多编号，请参阅[编码常数 (常数)](../../macro/const/const_encoding)。

## 检测

[GREP\_INFO\_EX](../structure/grep_info_ex) 和 [BATCH\_GREP\_INFO](../structure/batch_grep_info) 的成员 `nCP` 可以将编码与以下标志组合使用。如果 EmEditor 无法检测到其他编码，则使用该编码。要打开文件，请改用 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 的成员 `bDetect...`。

| 常数 | 值 | 含义 |
| --- | --- | --- |
| CODEPAGE\_DETECT\_UNICODE | 0x00020000 | 检测 Unicode (UTF-16)。 |
| CODEPAGE\_DETECT\_UTF8 | 0x00040000 | 检测 UTF-8。 |
| CODEPAGE\_DETECT\_CHARSET | 0x00080000 | 检测 HTML 或 XML 文件指定的字符集。 |
| CODEPAGE\_DETECT\_ALL | 0x00100000 | 检测所有编码。 |

常数 CODEPAGE\_JIS、CODEPAGE\_EUC、CODEPAGE\_AUTO\_SJIS\_JIS 和 CODEPAGE\_AUTO\_SJIS\_JIS\_EUC 已过时。请改用 50220、51932 和 50932。

## 另请参阅

- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
- [Editor\_LoadFileW](../macro/editor_loadfilew)
