# BatchReplaceInFiles 方法 (Editor 物件)

在多個檔案中取代多個字串。

### \[JavaScript\]

```javascript
nFound = editor.BatchReplaceInFiles( filters, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] );
```

### \[VBScript\]

```vbscript
nFound = editor.BatchReplaceInFiles( filters, strPath, nFlags[, nEncoding[, strFilesToIgnore[, strBackupPath[, nExFlags[, nLimit]]]]] )
```

## 參數

`filters`

指定包含搜尋字串和旗標的 [`Filters` 集合](../filters/index)。

`strPath`

指定要搜尋的路徑。它可以包括通配符，例如\\* 以及 ?。

`nFlags`

指定一個以下值的組合。

|     |     |
| --- | --- |
| eeFindRecursive | 在指定路徑的子資料夾中搜尋。 |
| eeFindReplaceIgnoreFiles | 忽略由 `strFilesToIgnore` 指定的檔案或資料夾。 |
| eeOpenDetectAll | 偵測所有編碼。 |
| eeOpenDetectCharset | 偵測 HTML/XML 字元集。 |
| eeOpenDetectUnicode | 偵測 Unicode 簽章 (BOM)。 |
| eeOpenDetectUTF8 | 偵測 UTF-8。 |
| eeReplaceBackup | 儲存備份。不能與 eeReplaceKeepOpen 合用。 |
| eeReplaceKeepOpen | 保持修改的檔案為開啟狀態。不能與 eeReplaceBackup 合用。 |

`nEncoding`

從 **[編碼常數](../const/const_encoding)** 中選擇或指定任何用於 Windows 操作系統的代碼頁。如果指定 0 或省略，將使用與搜尋的檔案名關聯的組態屬性中指定的編碼。

`strFilesToIgnore`

如果 `nFlags` 包括 eeFindReplaceIgnoreFiles，指定要忽略的檔案或資料夾名稱。它可以包括通配符，例如 \* 和 ?。要指定多個檔案，用分號 (;) 來隔開檔案。

`strBackupPath`

指定備份資料夾如果 `nFlags` 指定了 eeReplaceBackup。如果省略或指定空字串，則不儲存備份。

`nExFlags`

指定以下值的組合。但是，只能指定 eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中的一個。如果不指定，則使用預設的規則運算式引擎。

|     |     |
| --- | --- |
| eeExFindMulti | 執行 **多項全部取代**。如果未指定，則執行 **批次全部取代**。詳情請參閱 [**批次取代全部和多項取代全部之間的區別**](../../howto/search/batch_vs_bulk)。 |
| eeExFindRegexBoost | 使用 Boost.Regex 作為規則運算式引擎。 |
| eeExFindRegexOnigmo | 使用 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |

`nLimit`

當符合數達到此數字時，EmEditor 將停止搜尋檔案。如果指定 0 或省略，則 EmEditor 不會停止搜尋檔案。

## 返回值

返回值是在所有搜尋的檔案中取代的字串總數。

## 備註

除非 `nFlags` 指定 eeReplaceKeepOpen，否則無法復原此操作。
建議將 eeReplaceBackup 指定為 `nFlags` 並儲存備份。
如果備份資料夾中存在相同的檔案名，則新備份將覆蓋舊檔案。

## 範例

### \[JavaScript\]

以下範例會在資料夾的文字檔案中，將「apple」取代為「orange」，並將「banana」取代為「lemon」。原始檔案會儲存在備份資料夾中。

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange", 0 );
fs.AddReplace( "banana", "lemon", 0 );
n = editor.BatchReplaceInFiles( fs, "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

## 版本

支援 EmEditor Professional 20.0 或之後的版本。
