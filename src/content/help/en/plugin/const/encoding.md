# Encoding Constants

Functions and structures use a number for the encoding of a file, for example the member `nCP` of [LOAD\_FILE\_INFO\_EX](../structure/load_file_info), and the commands `EI_GET_ENCODE` and `EI_SET_ENCODE` of [EE\_INFO](../message/ee_info). {{win}}

| Constant | Value | Encoding |
| --- | --- | --- |
| CODEPAGE\_ANSI | 65536 | [System Default Encoding](../../glossary/systemdefaultencoding) |
| CODEPAGE\_UTF16LE | 65537 | Unicode (UTF-16LE) |
| CODEPAGE\_UTF16BE | 65538 | Unicode (UTF-16BE) |
| CODEPAGE\_UTF8 | 65001 | Unicode (UTF-8) |
| CODEPAGE\_UTF7 | 65000 | Unicode (UTF-7) |
| CODEPAGE\_USASCII | 20127 | US-ASCII (us-ascii) |
| CODEPAGE\_BINARY | 65539 | Binary (ASCII View) |
| CODEPAGE\_HEX | 65540 | Binary (Hexadecimal View) |
| CODEPAGE\_932 | 932 | Japanese (Shift-JIS, shift\_jis) |
| CODEPAGE\_936 | 936 | Chinese Simplified (gb2312) |
| CODEPAGE\_949 | 949 | Korean (ks\_c\_5601-1987) |
| CODEPAGE\_950 | 950 | Chinese Traditional (big5) |
| CODEPAGE\_50220 | 50220 | Japanese (JIS, iso-2022-jp) |

You can use the number of any Windows code page that is installed. [Encoding Constants (Constants)](../../macro/const/const_encoding) lists more numbers.

## Detection

The member `nCP` of [GREP\_INFO\_EX](../structure/grep_info_ex) and [BATCH\_GREP\_INFO](../structure/batch_grep_info) can combine an encoding with these flags. EmEditor uses the encoding if it cannot detect another one. To open a file, use the members `bDetect...` of [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) instead.

| Constant | Value | Meaning |
| --- | --- | --- |
| CODEPAGE\_DETECT\_UNICODE | 0x00020000 | Detects Unicode (UTF-16). |
| CODEPAGE\_DETECT\_UTF8 | 0x00040000 | Detects UTF-8. |
| CODEPAGE\_DETECT\_CHARSET | 0x00080000 | Detects the charset that an HTML or XML file specifies. |
| CODEPAGE\_DETECT\_ALL | 0x00100000 | Detects all encodings. |

The constants CODEPAGE\_JIS, CODEPAGE\_EUC, CODEPAGE\_AUTO\_SJIS\_JIS, and CODEPAGE\_AUTO\_SJIS\_JIS\_EUC are old. Use 50220, 51932, and 50932 instead.

## See Also

- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
- [Editor\_LoadFileW](../macro/editor_loadfilew)
