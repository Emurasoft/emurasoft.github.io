# 인코딩 상수

함수와 구조체에서는 파일의 인코딩을 번호로 나타냅니다. 예를 들어 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)의 `nCP` 멤버와 [EE\_INFO](../message/ee_info)의 `EI_GET_ENCODE` 및 `EI_SET_ENCODE` 명령에서 사용합니다. {{win}}

| 상수 | 값 | 인코딩 |
| --- | --- | --- |
| CODEPAGE\_ANSI | 65536 | [시스템 기본 인코딩](../../glossary/systemdefaultencoding) |
| CODEPAGE\_UTF16LE | 65537 | 유니코드 (UTF-16LE) |
| CODEPAGE\_UTF16BE | 65538 | 유니코드 (UTF-16BE) |
| CODEPAGE\_UTF8 | 65001 | 유니코드 (UTF-8) |
| CODEPAGE\_UTF7 | 65000 | 유니코드 (UTF-7) |
| CODEPAGE\_USASCII | 20127 | US-ASCII(us-ascii) |
| CODEPAGE\_BINARY | 65539 | 이진 (ASCII 보기) |
| CODEPAGE\_HEX | 65540 | 이진 (16진수 보기) |
| CODEPAGE\_932 | 932 | 일본어 (Shift-JIS, shift\_jis) |
| CODEPAGE\_936 | 936 | 중국어 간체 (gb2312) |
| CODEPAGE\_949 | 949 | 한국어 (ks\_c\_5601-1987) |
| CODEPAGE\_950 | 950 | 중국어 번체 (big5) |
| CODEPAGE\_50220 | 50220 | 일본어 (JIS, iso-2022-jp) |

설치되어 있는 모든 Windows 코드 페이지의 번호를 사용할 수 있습니다. 다른 번호는 [인코딩 상수 (상수)](../../macro/const/const_encoding)를 참조하십시오.

## 감지

[GREP\_INFO\_EX](../structure/grep_info_ex)와 [BATCH\_GREP\_INFO](../structure/batch_grep_info)의 `nCP` 멤버에서는 인코딩을 다음 플래그와 조합할 수 있습니다. EmEditor는 다른 인코딩을 감지하지 못하면 지정한 인코딩을 사용합니다. 파일을 열 때는 대신 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)의 `bDetect...` 멤버를 사용하십시오.

| 상수 | 값 | 의미 |
| --- | --- | --- |
| CODEPAGE\_DETECT\_UNICODE | 0x00020000 | 유니코드(UTF-16)를 감지합니다. |
| CODEPAGE\_DETECT\_UTF8 | 0x00040000 | UTF-8을 감지합니다. |
| CODEPAGE\_DETECT\_CHARSET | 0x00080000 | HTML 또는 XML 파일에 지정된 문자 집합을 감지합니다. |
| CODEPAGE\_DETECT\_ALL | 0x00100000 | 모든 인코딩을 감지합니다. |

상수 CODEPAGE\_JIS, CODEPAGE\_EUC, CODEPAGE\_AUTO\_SJIS\_JIS, CODEPAGE\_AUTO\_SJIS\_JIS\_EUC는 오래된 것입니다. 대신 50220, 51932, 50932를 사용하십시오.

## 참조

- [LOAD\_FILE\_INFO\_EX](../structure/load_file_info)
- [Editor\_LoadFileW](../macro/editor_loadfilew)
