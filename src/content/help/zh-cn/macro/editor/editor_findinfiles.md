# FindInFiles 方法 (Editor 对象)

在多个文件中搜索字符串。除非指定 eeFindOutput、eeFindOpenDirect 或 eeFindOpenFilter，否则结果将显示在当前窗口中。使用当前窗口时，如果其文档尚未保存，则会显示是否保存文件的提示消息。

### \[JavaScript\]

```javascript
nFound = editor.FindInFiles( strFind, strPath, nFlags[, nEncoding[, strFilesToIgnore[, nExFlags[, nLimit]]]] );
```

### \[VBScript\]

```vbscript
nFound = editor.FindInFiles( strFind, strPath, nFlags[, nEncoding[, strFilesToIgnore[, nExFlags[, nLimit]]]] )
```

## 参数

`strFind`

指定一个要搜索的字符串。

`strPath`

指定要搜索的路径。它包括通配符，例如\\* 以及 ?。

`nFlags`

指定一个下列值的组合。

|     |     |
| --- | --- |
| eeFindOpenDirect | 直接打开包含指定字符串的文档。 无法与 eeFindOpenFilter 或 eeFindOutput 合用。 |
| eeFindOpenFilter | 直接打开包含指定字符串的文档，并将指定字符串设为筛选。不能与 eeFindOpenDirect 或 eeFindOutput 合用。 |
| eeFindOutput | 在输出栏中以列表形式显示“在文件中查找”结果。不能与 eeFindOpenDirect 或 eeFindOpenFilter 合用。 |
| eeFindRecursive | 在指定路径的子文件夹中搜索。 |
| eeFindReplaceCase | 大小写需符合。 |
| eeFindReplaceEscSeq | 使用转义序列。不能与 eeFindReplaceRegExp 联用。 |
| eeFindReplaceIgnoreFiles | 忽略由 `strFilesToIgnore` 指定的文件或文件夹。 |
| eeFindReplaceOnlyWord | 匹配整个单词。 |
| eeFindReplaceRegExp | 使用正则表达式。不能与 eeFindReplaceEscSeq 联用。 |
| eeFindSaveHistory | 为重复搜索保存搜索过的字符串（EmEditor Professional 26.5 或更高版本）。 |
| eeOpenDetectAll | 检测所有编码。 |
| eeOpenDetectCharset | 检测 HTML/XML 字符集。 |
| eeOpenDetectUnicode | 检测 Unicode 签名 (BOM)。 |
| eeOpenDetectUTF8 | 检测 UTF-8。 |

此外，您可以指定以下值之一。

|     |     |
| --- | --- |
| eeFindFileAndMatched | 搜索结果将显示文件名和匹配的字符串。 |
| eeFindFileLineAndMatched | 搜索结果将显示文件名，行号和匹配的字符串。 |
| eeFindFileLineTruncated | 搜索结果将显示文件名、行号和匹配的行。过长的行将被截断。 |
| eeFindFileNamesOnly | 搜索结果仅显示文件名，而包含搜索字符串的整行将不显示为结果。 |
| eeFindLineOnly | 搜索结果仅显示包含搜索字符串的整行。 |
| eeFindMatchedOnly | 搜索结果仅显示匹配的字符串。 |

`nEncoding`

从 **[编码常数](../const/const_encoding)** 中选择或指定任何用于 Windows 操作系统的代码页。如果指定 0 或省略，将使用与搜索的文件名关联的配置属性中指定的编码。

`strFilesToIgnore`

如果 `nFlags` 包括 eeFindReplaceIgnoreFiles，指定要忽略的文件或文件夹名称。它能包括通配符，例如 \* 和 ?。要指定多个文件，用分号 (;) 来隔开文件。

`nExFlags`

指定下列值的组合。但是，只能指定 eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中的一个。如果不指定，则使用默认的正则表达式引擎。

|     |     |
| --- | --- |
| eeExFindCountFrequency | 从提取结果中创建常用字符串列表。必须与 eeFindLineOnly 或 eeFindMatchedOnly 合用。 |
| eeExFindFuzzy | 使用模糊匹配。 |
| eeExFindNumberRange | 匹配 [数字范围表达式](../../howto/search/number_range_syntax)。此标志不能与 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindOutputEncoding | 将编码名称附加到文件名。 |
| eeExFindRegexBoost | 使用 Boost.Regex 作为正则表达式引擎。 |
| eeExFindRegexOnigmo | 使用 Onigmo 作为正则表达式引擎，Ruby 语法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作为正则表达式引擎，Perl 语法。 |
| eeExFindSeparateCRLF | 将 CR 和 LF 分开处理。 |

`nLimit`

当匹配数达到此数字时，EmEditor 将停止搜索文件。如果指定 0 或省略，则 EmEditor 不会停止搜索文件。

## 返回值

返回值是在所有搜索的文件中包含匹配字符串的行数。

## 示例

### \[JavaScript\]

下面的示例在文件夹及其子文件夹的文本文件中查找 "apple"，并在输出栏中显示结果。

```javascript
n = editor.FindInFiles( "apple", "C:\\Test\\*.txt", eeFindRecursive | eeFindOutput );
alert( n );
```

## 版本

支持 EmEditor 4.02 或之后的版本。
