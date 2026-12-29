# GREP\_INFOW

Used by [Editor\_FindInFilesW inline function](../macro/editor_findinfilesw),
[Editor\_ReplaceInFilesW inline function](../macro/editor_replaceinfilesw) ( [EE\_FIND\_IN\_FILESW message](../message/ee_find_in_filesw), [EE\_REPLACE\_IN\_FILESW message](../message/ee_replace_in_filesw)). This structure is obsolete. Newer plug-ins should use the [GREP\_INFO\_EX structure](grep_info_ex) instead.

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

## Fields

`cbSize`

Specifies sizeof(GREP\_INFOW).

`nCP`

Specifies a code page by which a file is opened. If this is 0, the encoding specified in the configuration for each file is used.

| Value | Meaning |
| --- | --- |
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
| Others | Any code page available on the system. |
| CODEPAGE\_DETECT\_UNICODE | Detects Unicode. Can be combined with another value. |
| CODEPAGE\_DETECT\_UTF8 | Detects UTF-8. Can be combined with another value. |
| CODEPAGE\_DETECT\_CHARSET | Detects HTML/XML Charset. Can be combined with another value. |
| CODEPAGE\_DETECT\_ALL | Detects all code pages. Can be combined with another value. |

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_ESCAPE | Uses escape sequences. Cannot be combined with FLAG\_FIND\_REG\_EXP. |
| FLAG\_FIND\_FILENAMES\_ONLY | Only file names will be displayed and the whole lines containing the searched string will not be displayed as results. Cannot combine with FLAG\_FIND\_LINE\_ONLY or FLAG\_FIND\_MATCHED\_ONLY. |
| FLAG\_FIND\_IGNORE\_FILES | Ignores the files or folders specified by `pszFilesToIgnore`. |
| FLAG\_FIND\_LINE\_ONLY | Only the whole lines containing the searched string will be displayed as results. Cannot combine with FLAG\_FIND\_FILENAMES\_ONLY or FLAG\_FIND\_MATCHED\_ONLY. |
| FLAG\_FIND\_MATCHED\_ONLY | Only the matched strings will be displayed as results. Cannot combine with FLAG\_FIND\_FILENAMES\_ONLY or FLAG\_FIND\_LINE\_ONLY. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |
| FLAG\_FIND\_RECURSIVE | Searches in subfolders of the specified path. |
| FLAG\_FIND\_SAVE\_HISTORY | Saves the searched string in the history. |
| FLAG\_FIND\_REG\_EXP | Uses a regular expression. Cannot be combined with FLAG\_FIND\_ESCAPE. |
| FLAG\_FIND\_OPEN\_DIRECT | Directly opens the document that includes the specified string. Cannot combine with FLAG\_FIND\_OPEN\_FILTER or FLAG\_FIND\_OUTPUT. |
| FLAG\_FIND\_OPEN\_FILTER | Directly opens the document that includes the specified string, and set the specified string as the filter. Cannot combine with FLAG\_FIND\_OPEN\_DIRECT or FLAG\_FIND\_OUTPUT. |
| FLAG\_FIND\_OUTPUT | Displays the Find in Files results as a list in the Output Bar. Cannot combine with FLAG\_FIND\_OPEN\_DIRECT or FLAG\_FIND\_OPEN\_FILTER. |
| FLAG\_REPLACE\_BACKUP | Saves the backups. Cannot be combined with FLAG\_REPLACE\_KEEP\_OPEN. |
| FLAG\_REPLACE\_KEEP\_OPEN | Keeps the modified files open. Cannot be combined with FLAG\_REPLACE\_BACKUP. |
| FLAG\_FIND\_IGNORE\_BINARY | Ignores binary files. |
| FLAG\_FIND\_SHOW\_IGNORED | Shows ignored files in the results. |
| FLAG\_FIND\_FILE\_AND\_MATCHED | File names and matched strings will be displayed. Supported on Version 20.4 or later. |
| FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED | File names, line numbers and matched strings will be displayed. Supported on Version 20.4 or later. |
| FLAG\_FIND\_TRUNCATE | File names, line numbers and matched lines will be displayed. Long lines will be truncated. Supported on Version 25.4 or later. |

`pszFind`

Specifies a string to search for.

`pszReplace`

When replacing in files, specifies a string to replace with.

`pszPath`

Specifies a path to search from. It can include wild cards such as \* and
?.

`pszBackupPath`

When replacing in files, specifies the backup folder, if `nFlags`
includes FLAG\_REPLACE\_BACKUP.

`pszFilesToIgnore`

If `nFlags` includes FLAG\_FIND\_IGNORE\_FILES, specifies the file or
folder names to ignore. It can include wild cards such as \* and ?. To
specify multiple files, use semicolons (;) to separate them.

## Version

Supported on EmEditor Professional Version 4.02 or later.
