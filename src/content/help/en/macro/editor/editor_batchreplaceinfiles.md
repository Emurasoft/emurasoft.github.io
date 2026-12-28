# BatchReplaceInFiles Method (Editor Object)

Replaces multiple strings in multiple files.

### \[JavaScript\]

```javascript
nFound = editor.BatchReplaceInFiles( filters, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] );
```

### \[VBScript\]

```vbscript
nFound = editor.BatchReplaceInFiles( filters, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] )
```

## Parameters

`filters`

Specifies a [`Filters` Collection](../filters/index) which contains search strings and flags.

`strPath`

Specifies a path to search from. It can include wild cards such as \* and ?.

`nFlags`

Specifies a combination of the following values.

|     |     |
| --- | --- |
| eeFindRecursive | Searches in subfolders of the specified path. |
| eeFindReplaceIgnoreFiles | Ignores the files or folders specified by `strFilesToIgnore`. |
| eeOpenDetectAll | Detects all encodings. |
| eeOpenDetectCharset | Detects HTML/XML Charset. |
| eeOpenDetectUnicode | Detects Unicode signature (BOM). |
| eeOpenDetectUTF8 | Detects UTF-8. |
| eeReplaceBackup | Saves the backups. Cannot combine with eeReplaceKeepOpen. |
| eeReplaceKeepOpen | Keeps the modified files open. Cannot combine with eeReplaceBackup. |

`nEncoding`

Select from the **[Encoding Constants](../const/const_encoding)**,
or specify any code page used in the Windows Operating System. If 0 is specified or omitted, the encoding specified in the configuration properties associated with the searched file name will be used.

`strFilesToIgnore`

If `nFlags` includes eeFindReplaceIgnoreFiles, specifies the file or
folder names to ignore. It can include wild cards such as \* and ?. To specify
multiple files, use semicolons (;) to separate them.

`strBackupPath`

Specifies the backup folder if `nFlags` specifies eeReplaceBackup. If this is omitted or is an empty string, no backups are saved.

`nExFlags`

Specifies a combination of the following values. However, only one of eeExFindRegexBoost, eeExFindRegexOnigmo, and eeExFindRegexOnigmoPerl can be specified. If none of them is specified, the default regular expression engine is used.

|     |     |
| --- | --- |
| eeExFindMulti | Performs **Bulk Replace All**. If this is not specified, performs **Batch Replace All**. See [**Difference between Batch Replace All and Bulk Replace All**](../../howto/search/batch_vs_bulk) for more information. |
| eeExFindRegexBoost | Uses Boost.Regex as the regular expression engine. |
| eeExFindRegexOnigmo | Uses Onigmo as the regular expression engine, using the Ruby syntax. |
| eeExFindRegexOnigmoPerl | Uses Onigmo as the regular expression engine, using the Perl syntax. |

`nLimit`

EmEditor stops searching files when the number of matches reaches this number. If 0 is specified or this is omitted, EmEditor does not stop searching files.

## Return Values

The return value is the total number of replaced strings in all the searched files.

## Remarks

This action cannot be undone unless `nFlags` specifies eeReplaceKeepOpen.
It is recommended to specify eeReplaceBackup in `nFlags` to save backups.
If the same file name exists in the backup folder, the new backup will overwrite
the old file.

## Examples

### \[JavaScript\]

The following example replaces "apple" with "orange", and "banana" with "lemon", in the text files of a folder. The original files are saved in a backup folder.

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange", 0 );
fs.AddReplace( "banana", "lemon", 0 );
n = editor.BatchReplaceInFiles( fs, "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

## Version

Supported on EmEditor Professional Version 20.0 or later.
