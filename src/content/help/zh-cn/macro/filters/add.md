# Add 方法 (Filters 集合)

将筛选添加到列表的末尾。

### \[JavaScript\]

```javascript
list.Add( strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ] );
```

### \[VBScript\]

```vbscript
list.Add strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ]
```

## 参数

`strFilter`

指定一个要搜索的字符串。

`bEnabled`

指定是否要启用这个筛选。

`iColumn`

指定要搜索的文本的列的索引 (从 1 开始)。如果要搜索整行，请指定 0；如果要以字符数通过 `xBegin` 和 `xEnd` 指定文本的开始和结尾，请指定 -1。

`nFlags`

指定一个下列值的组合。

|     |     |
| --- | --- |
| eeFindLogicalOr | 如果筛选有多个级别，则指定与上一级的逻辑或 (logical OR) 运算。 |
| eeFindNegative | 显示筛选工具栏并排除与指定字符串匹配的行。 |
| eeFindReplaceCase | 大小写需符合。 |
| eeFindReplaceEscSeq | 使用转义序列。不能与 eeFindReplaceRegExp 合用。 |
| eeFindReplaceOnlyWord | 整个单词需匹配。 |
| eeFindReplaceRegExp | 使用正则表达式搜索字符串。不能与 eeFindReplaceEscSeq 合用。 |
| eeFindWholeString | 匹配整个字符串。 |

`xBegin`

指定要搜索的文本的起始列的索引 (逻辑字符数)。如果要从文本末尾开始计数并以 `xEnd` 指定，请指定 0。要启用此字段，`iColumn` 必须是 -1。

`xEnd`

指定要搜索的文本的末尾列的索引 (逻辑字符数)。如果要搜索剩余的所有文本，请指定 0。要启用此字段，`iColumn` 必须是 -1。

`strReplace`

指定要替换为的字符串。

`nExFlags`

指定一个下列值的组合:

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | 仅匹配书签行。此标志不能与 eeExFindUnbookmarkedOnly 合用。 |
| eeExFindCrLf | 匹配换行符为 CR 和 LF 的行。此标志必须与 eeExFindMatchNL 合用。 |
| eeExFindCrOnly | 匹配换行符仅是 CR 的行。此标志必须与 eeExFindMatchNL 合用。 |
| eeExFindLfOnly | 匹配换行符仅是 LF 的行。此标志必须与 eeExFindMatchNL 合用。 |
| eeExFindMatchNL | 匹配指定的换行符。此标志应与 eeExFindCrLf，eeExFindCrOnly，eeExFindLfOnly，和/或 eeExFindNLOthers 合用。 |
| eeExFindNLOthers | 匹配没有换行符的行。这些行包括文件的最后一行和很长的行，这些行继续到下一行而没有换行符。此标志必须与 eeExFindMatchNL 合用。 |
| eeExFindUnbookmarkedOnly | 仅匹配未标示为书签的行。此标志不能与 eeExFindBookmarkedOnly 合用。 |
| eeExFilterBegin | 指定一个开始筛选。此标志不能与 eeExFilterEnd 合用。 |
| eeExFilterEnd | 指定一个结束筛选。此标志不能与 eeExFilterBegin 合用。 |
| eeExFindLinkFile | 指定 `strFilter` 是链接文件的文件路径，该链接文件包含多个用换行符分隔的搜索字符串。如果一行中包含制表符，则搜索字符串是第一个不包含制表符的字符串。 `strFilter` 可以是 EmEditor 安装路径的相对路径。它可以包含环境变量，例如 %USERPROFILE%。要指定正在运行的宏文件夹中的文件，请使用以下形式：<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindNumberRange | 匹配 [数字范围表达式](../../howto/search/number_range_syntax)。此标志不能与 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindFuzzy | 使用模糊匹配。 |

## 备注

位于 `xEnd` 的字符不会被搜索。例如，要搜索前 5 个字符，请将 `xBegin` 指定为 1，将 `xEnd` 指定为 6。要搜索最后 5 个字符，请指定 0 和 6。

## 示例

### \[JavaScript\]

下面的示例显示包含 "apple" 或 "cherry" 的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "cherry", true, 0, eeFindLogicalOr );
document.filters = fs;
```

## 版本

支持 EmEditor 16.0 或之后的版本。`strReplace` 和 `nExFlags` 参数是在版本 19.9 中添加的。
