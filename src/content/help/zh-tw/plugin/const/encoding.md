# 編碼常數

函式和結構使用編號表示檔案的編碼，例如 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 的 `nCP` 成員，以及 [EE\_INFO](../message/ee_info) 的 `EI_GET_ENCODE` 和 `EI_SET_ENCODE` 命令。 {{win}}

| 常數 | 值 | 編碼 |
| --- | --- | --- |
| CODEPAGE\_ANSI | 65536 | [系統預設編碼](../../glossary/systemdefaultencoding) |
| CODEPAGE\_UTF16LE | 65537 | Unicode (UTF-16LE) |
| CODEPAGE\_UTF16BE | 65538 | Unicode (UTF-16BE) |
| CODEPAGE\_UTF8 | 65001 | Unicode (UTF-8) |
| CODEPAGE\_UTF7 | 65000 | Unicode (UTF-7) |
| CODEPAGE\_USASCII | 20127 | US-ASCII (us-ascii) |
| CODEPAGE\_BINARY | 65539 | 二進位 (ASCII 檢視) |
| CODEPAGE\_HEX | 65540 | 二進位 (十六進位檢視) |
| CODEPAGE\_932 | 932 | 日文 (Shift-JIS, shift\_jis) |
| CODEPAGE\_936 | 936 | 簡體中文 (gb2312) |
| CODEPAGE\_949 | 949 | 韓文 (ks\_c\_5601-1987) |
| CODEPAGE\_950 | 950 | 繁體中文 (big5) |
| CODEPAGE\_50220 | 50220 | 日文 (JIS, iso-2022-jp) |

您可以使用已安裝的任何 Windows 字碼頁的編號。如需更多編號，請參閱[編碼常數 (常數)](../../macro/const/const_encoding)。

## 偵測

[GREP\_INFO\_EX](../structure/grep_info_ex) 和 [BATCH\_GREP\_INFO](../structure/batch_grep_info) 的 `nCP` 成員可以將編碼與下列旗標組合。如果 EmEditor 無法偵測到其他編碼，就會使用該編碼。若要開啟檔案，請改用 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 的 `bDetect...` 成員。

| 常數 | 值 | 意義 |
| --- | --- | --- |
| CODEPAGE\_DETECT\_UNICODE | 0x00020000 | 偵測 Unicode (UTF-16)。 |
| CODEPAGE\_DETECT\_UTF8 | 0x00040000 | 偵測 UTF-8。 |
| CODEPAGE\_DETECT\_CHARSET | 0x00080000 | 偵測 HTML 或 XML 檔案指定的字元集。 |
| CODEPAGE\_DETECT\_ALL | 0x00100000 | 偵測所有編碼。 |

常數 CODEPAGE\_JIS、CODEPAGE\_EUC、CODEPAGE\_AUTO\_SJIS\_JIS 和 CODEPAGE\_AUTO\_SJIS\_JIS\_EUC 是舊的常數。請改用 50220、51932 和 50932。

## 另請參閱

- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
- [Editor\_LoadFileW](../macro/editor_loadfilew)
