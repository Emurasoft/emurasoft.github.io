# エンコード定数

関数や構造体では、ファイルのエンコードを番号で指定します。たとえば、[LOAD\_FILE\_INFO\_EX](../structure/load_file_info) の `nCP` メンバーや、[EE\_INFO](../message/ee_info) の `EI_GET_ENCODE` コマンドと `EI_SET_ENCODE` コマンドで使用します。 {{win}}

| 定数 | 値 | エンコード |
| --- | --- | --- |
| CODEPAGE\_ANSI | 65536 | [システム既定のエンコード](../../glossary/systemdefaultencoding) |
| CODEPAGE\_UTF16LE | 65537 | Unicode (UTF-16LE) |
| CODEPAGE\_UTF16BE | 65538 | Unicode (UTF-16BE) |
| CODEPAGE\_UTF8 | 65001 | Unicode (UTF-8) |
| CODEPAGE\_UTF7 | 65000 | Unicode (UTF-7) |
| CODEPAGE\_USASCII | 20127 | US-ASCII (us-ascii) |
| CODEPAGE\_BINARY | 65539 | バイナリ (アスキー表示) |
| CODEPAGE\_HEX | 65540 | バイナリ (16進数表示) |
| CODEPAGE\_932 | 932 | 日本語 (シフト JIS, shift\_jis) |
| CODEPAGE\_936 | 936 | 簡体字中国語 (gb2312) |
| CODEPAGE\_949 | 949 | 韓国語 (ks\_c\_5601-1987) |
| CODEPAGE\_950 | 950 | 繁体字中国語 (big5) |
| CODEPAGE\_50220 | 50220 | 日本語 (JIS, iso-2022-jp) |

インストールされている Windows のコード ページの番号も、すべて使用できます。そのほかの番号については、[エンコード定数 (定数)](../../macro/const/const_encoding)を参照してください。

## 検出

[GREP\_INFO\_EX](../structure/grep_info_ex) と [BATCH\_GREP\_INFO](../structure/batch_grep_info) の `nCP` メンバーには、エンコードと次のフラグを組み合わせて指定できます。指定したエンコードは、ほかのエンコードを検出できなかった場合に使用されます。ファイルを開く場合は、代わりに [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) の `bDetect...` メンバーを使用してください。

| 定数 | 値 | 説明 |
| --- | --- | --- |
| CODEPAGE\_DETECT\_UNICODE | 0x00020000 | Unicode (UTF-16) を検出します。 |
| CODEPAGE\_DETECT\_UTF8 | 0x00040000 | UTF-8 を検出します。 |
| CODEPAGE\_DETECT\_CHARSET | 0x00080000 | HTML または XML ファイルで指定されている charset を検出します。 |
| CODEPAGE\_DETECT\_ALL | 0x00100000 | すべてのエンコードを検出します。 |

CODEPAGE\_JIS、CODEPAGE\_EUC、CODEPAGE\_AUTO\_SJIS\_JIS、CODEPAGE\_AUTO\_SJIS\_JIS\_EUC は古い定数です。代わりに 50220、51932、50932 を使用してください。

## 関連項目

- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
- [Editor\_LoadFileW](../macro/editor_loadfilew)
