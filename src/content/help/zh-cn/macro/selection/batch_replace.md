# BatchReplace 方法 (Selection 对象)

替换多个字符串。

### \[JavaScript\]

```javascript
nFound = document.selection.BatchReplace( filters, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.BatchReplace( filters, nFlags[, nExFlags] )
```

## 参数

`filters`

指定包含搜索和替换字符串和标志的 [`Filters` 集合](../filters/index)。

`nFlags`

指定下列值的组合。必须指定 eeReplaceAll 或 eeFindExtract，否则该方法会失败。

|     |     |
| --- | --- |
| eeFindExtract | 提取匹配的字符串，并将其替换为替换字符串。如果在 `nExFlags` 中未指定 eeExFindInsertColumn，则将结果提取到新文档中。此时，每个筛选必须使用正则表达式或数字范围，并且替换字符串不能为空。<br>如果在 `nExFlags` 中指定 eeExFindInsertColumn，则将结果插入为新列。此时，CSV 文档必须处于活动状态，并且必须选择一列或多列。如果每个筛选不使用正则表达式或数字范围，则替换字符串必须为空，新列将包含匹配的字符串。 |
| eeFindMatchDotNL | 正则表达式 "." 匹配换行符。 |
| eeFindOutput | 把提取结果显示在输出栏中。一定要与 eeFindExtract 合用。 |
| eeFindReplaceEmbeddedNL | 在 CSV 文档中只匹配嵌入式换行，不匹配其他换行。 |
| eeFindReplaceOpenDoc | 在同一个框架窗口中，搜索所有打开的文档。 |
| eeFindReplaceQuiet | 状态栏上不显示消息如果没有找到任何字符串的话。 |
| eeFindReplaceSelOnly | 仅在选区内搜索。 |
| eeReplaceAll | 一次性全部替换。 |

`nExFlags`

指定一个下列值的组合。但是，eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中只能指定一个。如果不指定，那么会使用默认的正则表达式引擎。

|     |     |
| --- | --- |
| eeExFindBOL | 正则表达式 ‘^’ 可匹配选取部分的开头。 |
| eeExFindEOL | 正则表达式 ‘$’ 可匹配选取部分的末尾。 |
| eeExFindInsertColumn | 为提取的列创建一个新的 CSV 列。必须在 nFlags 中指定 eeFindExtract。新列将插入到原始列的右侧。 |
| eeExFindLookaround | 只在选区内进行正则表达式搜索时用前后断言。 |
| eeExFindMulti | 执行 **多项替换全部**。如果未指定，则执行 **批处理替换全部**。详情请参阅 [**批处理和多项之间的区别**](../../howto/search/batch_vs_bulk)。 |
| eeExFindRegexBoost | 把 Boost.Regex 作为正则表达式引擎。 |
| eeExFindRegexOnigmo | 把 Onigmo 作为正则表达式引擎，Ruby 语法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作为正则表达式引擎，Perl 语法。 |
| eeExFindSeparateCRLF | 区分 CR 和 LF。 |

## 返回值

返回被替换或提取的匹配字符串数。如果没有找到字符串，则返回 0。

## 示例

### \[JavaScript\]

下面的示例将 "apple" 替换为 "banana"，将 "banana" 替换为 "apple"。使用 eeExFindMulti 时，已替换的字符串不会再次被替换。

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "banana", 0 );
fs.AddReplace( "banana", "apple", 0 );
n = document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

## 版本

支持 EmEditor Professional 19.9 或之后的版本。
