# Error Codes

Many functions return an HRESULT value. A negative value is an error. Use the macros `SUCCEEDED( hr )` and `FAILED( hr )` to test it. Apart from the usual Windows values such as E\_FAIL, E\_INVALIDARG, and E\_ABORT, `plugin.h` defines these values. For most of them, the table shows the message that EmEditor displays. {{win}}

| Constant | Value | Meaning |
| --- | --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 0xa0000001 | The first document is not open. |
| E\_DOCUMENT\_2\_NOT\_FOUND | 0xa0000002 | The second document is not open. |
| E\_COLUMN\_1\_NOT\_FOUND | 0xa0000003 | Cannot find the first column. |
| E\_COLUMN\_2\_NOT\_FOUND | 0xa0000004 | Cannot find the second column. |
| E\_SELECT\_SYNTAX | 0xa0000005 | Syntax error in the Select string. |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 0xa0000006 | Cannot find the specified document in the Select string. |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 0xa0000007 | Cannot find the specified column in the Select string. |
| E\_DIFFERENT\_CSV\_MODE | 0xa0000008 | The CSV modes of the two documents are different. |
| E\_NOT\_MDI | 0xa0000009 | Enable tabs, or select a different output destination for this tool. |
| E\_WRITE\_TEMP\_FILE | 0xa000000a | Error writing the temporary file. |
| E\_BASE64\_LENGTH | 0xa000000b | The input string length must be a multiple of 4. |
| E\_BASE64\_BINARY | 0xa000000c | The encoded text contains a NULL character. It will be saved as a binary file. |
| E\_ABORT\_NEED\_UNDO | 0xa0000010 | The operation was canceled, and the changes that were already made should be undone. |
| E\_CANNOT\_FIND\_PLUGIN | 0xa0000011 | The plug-in was not found. |
| E\_NO\_SELECTION | 0xa0000012 | To operate on a selection, select some text. |
| E\_CELL\_INCLUDES\_DELIMITER | 0xa0000013 | A delimiter was found within a cell in the document. |
| E\_INCONSISTENT\_NUM\_OF\_CELLS | 0xa0000014 | The number of cells to insert is greater than the number of lines in the document. |
| E\_FILTER\_NOT\_SUPPORTED | 0xa0000018 | This command isn't supported for filtered documents. |
| E\_SEL\_CONTAINS\_READONLY | 0xa0000019 | The selection contains read-only headings, or narrowing mode is enabled. |
| E\_EMPTY\_MULTI\_SEL | 0xa0000020 | All multiple selections are empty. |
| E\_FAILED\_TO\_OPEN | 0xa0000021 | Failed to open. |
| E\_MULTI\_BYTE\_TO\_WIDE\_CHAR | 0xa0000022 | An error occurred while converting a character string to a UTF-16 string. |
| E\_WIDE\_CHAR\_TO\_MULTI\_BYTE | 0xa0000023 | An error occurred while converting a UTF-16 string to a character string. |
| E\_FAILED\_TO\_MAP\_VIEW | 0xa0000024 | The MapViewOfFile function returned an error. |
| E\_GREP\_LARGER\_THAN\_2G | 0xa0000025 | The 2 GB maximum size for Replace in Files was exceeded. Try using the Keep Modified Files Open option. |
| E\_BACKUP\_COPY | 0xa0000026 | Failed to create a backup copy. |
| E\_TOO\_MANY\_FILES | 0xa0000030 | Too many files. |
| E\_INSERT\_COLUMN\_REQUIREMENT | 0xa0000038 | To extract and insert a new column, a CSV document must be active and one or more columns must be selected. The Replace with string must be empty unless regular expressions or number ranges are used. |
| E\_WRONG\_NUM\_FORMAT | 0xa0000039 | An incorrect number/IP address range format was detected. |
| E\_REGEX\_UNKNOWN | 0xa0000040 | An unknown error occurred in the regular expression engine. |
| E\_NOT\_SUPPORTED\_SEARCH | 0xa0000041 | This operation doesn't support fuzzy matching or search strings that include newlines. |
| E\_NOT\_KEEP\_OPEN | 0xa0000042 | Please enable the Keep Modified Files Open option to continue. |
| E\_EMPTY\_FIND | 0xa0000043 | The string to find is empty. |
| E\_INCONSISTENT\_COLUMNS | 0xa0000044 | An inconsistent number of columns was detected. |
| E\_V8\_CASE\_INSENSITIVE | 0xa0000045 | V8 JavaScript treats all properties and methods as case-sensitive, but part of the macro was written incorrectly (partially checked). Please rewrite the entire macro with the correct capitalization. |
| E\_V8\_NESTING\_ERROR | 0xa0000046 | A V8 nesting error occurred. |
| E\_UNFIT\_STRING\_FOUND | 0xa0000047 | Some strings exceed the column width. |
| E\_EMBEDDED\_NEWLINES | 0xa0000048 | Embedded newline characters were detected. |
| E\_NULL\_FOUND | 0xa0000050 | The file contains null characters (00H). |
| E\_AI\_DISALLOWED | 0xa0000051 | The use of the "fetch" function, including by the AI macro, is disallowed by the administrator, or the ChatAI plug-in is not installed. |
| S\_MATCHED | 0x20000001 | The two documents are identical. |
| S\_MATCHED\_IGNORED | 0x20000002 | The two documents are identical apart from differences that the settings ignore. |
| S\_DIFF | 0x20000003 | The two documents are different. |
| S\_BINARY\_FILE | 0x20000004 | This file was skipped because it is a binary file. |
| S\_SKIPPED\_IGNORED | 0x20000005 | This file was skipped because its file or folder name matches the specified string. |

## See Also

- [If a Plug-in Does Not Work (Tutorial)](../tutorial/troubleshoot)
- [Editor\_Join](../macro/editor_join)
