# LOAD\_FILE\_INFO\_EX

Used by [Editor\_LoadFileA](../macro/editor_loadfilea)
and [Editor\_LoadFileW](../macro/editor_loadfilew)
inline functions ( [EE\_LOAD\_FILEA](../message/ee_load_filea) and
[EE\_LOAD\_FILEW](../message/ee_load_filew) messages), and by [Editor\_InsertFileA](../macro/editor_insertfilea)
and [Editor\_InsertFileW](../macro/editor_insertfilew)
inline functions ( [EE\_INSERT\_FILEA](../message/ee_insert_filea) and
[EE\_INSERT\_FILEW](../message/ee_insert_filew) messages).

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

The [EE\_LOAD\_FILEA](../message/ee_load_filea) and [EE\_LOAD\_FILEW](../message/ee_load_filew) messages also accept the LOAD\_FILE\_INFO\_EX\_V2 structure, which adds the initial cursor position.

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

## Fields

`cbSize`

Must be sizeof(LOAD\_FILE\_INFO\_EX), or sizeof(LOAD\_FILE\_INFO\_EX\_V2) to use the `xCursor` and `yCursor` fields.

`nCP`

Specifies a code page by which a file is opened.

| Value | Meaning |
| --- | --- |
| CODEPAGE\_CONFIG | Uses file encodings specified in the configuration associated with the opened file. |
| CODEPAGE\_ANSI | Normal ANSI |
| CODEPAGE\_UNICODE | Unicode little endian |
| CODEPAGE\_UNICODE\_BIGENDIAN | Unicode big endian |
| CODEPAGE\_UTF8 | UTF-8 |
| CODEPAGE\_UTF7 | UTF-7 |
| CODEPAGE\_932 | Japanese Shift JIS |
| CODEPAGE\_JIS | Japanese JIS |
| CODEPAGE\_EUC | Japanese EUC |
| CODEPAGE\_AUTO\_SJIS\_JIS | Detects Japanese Shift JIS and JIS. |
| CODEPAGE\_AUTO\_SJIS\_JIS\_EUC | Detects Japanese Shift JIS, JIS, and EUC. |
| Others | All code pages you can use by system. |

`bDetectUnicode`

If TRUE, Unicode will be detected.

`bDetectAll`

If TRUE, all code pages will be detected.

`bDetectCharset`

If TRUE, HTML/XML Charset will be detected.

`bDetectUTF8`

If TRUE, UTF-8 will be detected.

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| LFI\_ALLOW\_ASYNC\_OPEN | Allows a file to be opened asynchronously. |
| LFI\_ALLOW\_NEW\_WINDOW | Opens the file in a new tab or window. Without this flag, the file replaces the active document, and EmEditor asks the user to save this document if it is modified. |
| LFI\_USE\_DISK\_MODE | Uses the disk-based mode when opening a file. Supported on Version 17.8 or later. In Version 22.5 and earlier, `plugin.h` has the name LFI\_USE\_TEMP\_FILE. |
| LFI\_DONT\_USE\_DISK\_MODE | Doesn't use the disk-based mode when opening a file. If neither LFI\_USE\_DISK\_MODE nor LFI\_DONT\_USE\_DISK\_MODE is specified, EmEditor automatically selects to use the disk-based mode depending on the size of the file that is about to be opened. Supported on Version 17.8 or later. In Version 22.5 and earlier, `plugin.h` has the name LFI\_DONT\_USE\_TEMP\_FILE. |
| LFI\_DONT\_ADD\_RECENT | Doesn't add the file path to the recent file list. Supported on Version 21.7 or later. |

`xCursor`

LOAD\_FILE\_INFO\_EX\_V2 only. Specifies the zero-based column, in logical coordinates, where the cursor is placed after the file is opened. Specify INT\_MIN for both `xCursor` and `yCursor` to keep the default cursor position.

`yCursor`

LOAD\_FILE\_INFO\_EX\_V2 only. Specifies the zero-based line, in logical coordinates, where the cursor is placed after the file is opened.
