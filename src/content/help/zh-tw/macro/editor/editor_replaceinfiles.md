# ReplaceInFiles 方法 (Editor 物件)

在多個檔案中取代文字。

### \[JavaScript\]

```javascript
nFound = editor.ReplaceInFiles( strFind, strReplace, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] );
```

### \[VBScript\]

```vbscript
nFound = editor.ReplaceInFiles( strFind, strReplace, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] )
```

## 參數

`strFind`

指定一個要搜尋的字串。

`strReplace`

指定一個要取代為的字串。

`strPath`

指定一個要搜尋的路徑。它包括通配符例如 \\* 和 ?。

`nFlags`

指定一個下列值的組合。

|     |     |
| --- | --- |
| eeFindRecursive | 在指定路徑的子資料夾中搜尋。 |
| eeFindReplaceCase | 區分大小寫。 |
| eeFindReplaceEscSeq | 使用逸出數列。不能與 eeFindReplaceRegExp 合用。 |
| eeFindReplaceIgnoreFiles | 忽略由 `strFilesToIgnore` 指定的檔案或資料夾。 |
| eeFindReplaceOnlyWord | 符合整個單字。 |
| eeFindReplaceRegExp | 使用規則運算式。不能與 eeFindReplaceEscSeq 合用。 |
| eeFindSaveHistory | 為重複搜尋儲存搜尋過的字串（EmEditor Professional 26.5 或更高版本）。 |
| eeOpenDetectAll | 偵測所有編碼。 |
| eeOpenDetectCharset | 偵測 HTML/XML 字元集。 |
| eeOpenDetectUnicode | 偵測 Unicode 簽章 (BOM)。 |
| eeOpenDetectUTF8 | 偵測 UTF-8。 |
| eeReplaceBackup | 儲存備份。不能與 eeReplaceKeepOpen 合用。 |
| eeReplaceKeepOpen | 保持已修改的檔案開啟。不能與 eeReplaceBackup 合用。 |

`nEncoding`

從 **[編碼常數](../const/const_encoding)** 中選擇或指定任何用於 Windows 操作系統的代碼頁。如果指定 0 或省略，將使用與搜尋的檔案名關聯的組態屬性中指定的編碼。

`strFilesToIgnore`

如果 `nFlags` 包括 eeFindReplaceIgnoreFiles，指定要忽略的檔案或資料夾名稱。它能包括通配符，例如 \* 和 ?。要指定多個檔案，用分號 (;) 來隔開檔案。

`strBackupPath`

指定備份資料夾如果 `nFlags` 指定 eeReplaceBackup。如果省略或指定空字串，則不儲存備份。

`nExFlags`

指定以下值的組合。但是，只能指定 eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中的一個。如果不指定，則使用預設的規則運算式引擎。

|     |     |
| --- | --- |
| eeExFindFuzzy | 使用模糊比對。 |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindRegexBoost | 使用 Boost.Regex 作為規則運算式引擎。 |
| eeExFindRegexOnigmo | 使用 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |
| eeExFindSeparateCRLF | 分別處理 CR 和 LF。 |

`nLimit`

當符合數達到此數字時，EmEditor 將停止搜尋檔案。如果指定 0 或省略，則 EmEditor 不會停止搜尋檔案。

## 返回值

返回值是所有搜尋的檔案中已取代字串的總數。

## 備註

這個動作不能被復原除非 `nFlags` 指定 eeReplaceKeepOpen。建議您把 eeReplaceBackup 指定為 `nFlags` 並儲存備份。如果相同的檔案名稱存在在備份資料夾中，那麼新的備份會覆蓋舊的檔案。

## 範例

### \[JavaScript\]

以下範例會在資料夾的文字檔案中，將「apple」取代為「orange」。原始檔案會儲存在備份資料夾中。

```javascript
n = editor.ReplaceInFiles( "apple", "orange", "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

## 版本

支援 EmEditor 4.02 或之後的版本。
