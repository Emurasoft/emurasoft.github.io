# FindInFiles 方法 (Editor 物件)

在多個檔案中搜尋字串。除非指定 eeFindOutput、eeFindOpenDirect 或 eeFindOpenFilter，否則結果將顯示在目前視窗中。使用目前視窗時，如果其文件尚未儲存，則會顯示是否儲存檔案的提示訊息。

### \[JavaScript\]

```javascript
nFound = editor.FindInFiles( strFind, strPath, nFlags[, nEncoding[, strFilesToIgnore[, nExFlags[, nLimit]]]] );
```

### \[VBScript\]

```vbscript
nFound = editor.FindInFiles( strFind, strPath, nFlags[, nEncoding[, strFilesToIgnore[, nExFlags[, nLimit]]]] )
```

## 參數

`strFind`

指定一個要搜尋的字串。

`strPath`

指定要搜尋的路徑。它包括通配符，例如\\* 以及 ?。

`nFlags`

指定一個下列值的組合。

|     |     |
| --- | --- |
| eeFindOpenDirect | 直接開啟包含指定字串的文件。 無法與 eeFindOpenFilter 或 eeFindOutput 合用。 |
| eeFindOpenFilter | 直接開啟包含指定字串的文件，並將指定字串設為篩選。不能與 eeFindOpenDirect 或 eeFindOutput 合用。 |
| eeFindOutput | 在輸出列中以清單形式顯示「多檔尋找」結果。不能與 eeFindOpenDirect 或 eeFindOpenFilter 合用。 |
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

此外，您可以指定以下值之一。

|     |     |
| --- | --- |
| eeFindFileAndMatched | 搜尋結果將顯示檔案名和符合的字串。 |
| eeFindFileLineAndMatched | 搜尋結果將顯示檔案名，行號和符合的字串。 |
| eeFindFileLineTruncated | 搜尋結果將顯示檔案名、行號與符合的行。過長的行將被截斷。 |
| eeFindFileNamesOnly | 搜尋結果僅顯示檔案名，而包含搜尋字串的整行將不顯示為結果。 |
| eeFindLineOnly | 搜尋結果僅顯示包含搜尋字串的整行。 |
| eeFindMatchedOnly | 搜尋結果僅顯示符合的字串。 |

`nEncoding`

從 **[編碼常數](../const/const_encoding)** 中選擇或指定任何用於 Windows 操作系統的代碼頁。如果指定 0 或省略，將使用與搜尋的檔案名關聯的組態屬性中指定的編碼。

`strFilesToIgnore`

如果 `nFlags` 包括 eeFindReplaceIgnoreFiles，指定要忽略的檔案或資料夾名稱。它能包括通配符，例如 \* 和 ?。要指定多個檔案，用分號 (;) 來隔開檔案。

`nExFlags`

指定以下值的組合。但是，只能指定 eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中的一個。如果不指定，則使用預設的規則運算式引擎。

|     |     |
| --- | --- |
| eeExFindCountFrequency | 從擷取結果中建立常見字串清單。必須與 eeFindLineOnly 或 eeFindMatchedOnly 合用。 |
| eeExFindFuzzy | 使用模糊比對。 |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindOutputEncoding | 將編碼名稱附加到檔案名。 |
| eeExFindRegexBoost | 使用 Boost.Regex 作為規則運算式引擎。 |
| eeExFindRegexOnigmo | 使用 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |
| eeExFindSeparateCRLF | 分別處理 CR 和 LF。 |

`nLimit`

當符合數達到此數字時，EmEditor 將停止搜尋檔案。如果指定 0 或省略，則 EmEditor 不會停止搜尋檔案。

## 返回值

返回值是在所有搜尋的檔案中包含符合字串的行數。

## 範例

### \[JavaScript\]

以下範例會在資料夾及其子資料夾的文字檔案中搜尋「apple」，並在輸出列中顯示結果。

```javascript
n = editor.FindInFiles( "apple", "C:\\Test\\*.txt", eeFindRecursive | eeFindOutput );
alert( n );
```

## 版本

支援 EmEditor 4.02 或之後的版本。
