# 创建语法文件

语法文件 (`.esy`) 包含一种编程语言的关键字和颜色。如果要使用 EmEditor 不支持的语言，或要与他人共享你的关键字，请创建语法文件。

1. 选择与你的语言相似的语言的[配置](config_select)，例如 Perl。
2. 在 **工具** 菜单上选择 [**当前配置属性**](../../cmd/tools/customize)，然后打开 [**高亮 (1)** 页面](../../dlg/properties/highlight1/index)。
3. 点击 **导出**，然后以新名称保存文件。
4. 在 EmEditor 中打开该文件，更改选项和关键字，然后保存文件。
5. 为你的语言[创建配置](config_new)。
6. 在新配置的属性中，打开 **高亮 (1)** 页面，点击 **导入**，然后选择你的文件。

## 语言的选项

每个选项在文件的开头各占一行。

| 选项 | 值 |
| --- | --- |
| `#Highlight=` | `on` 表示以彩色显示关键字，否则为 `off` |
| `#BeginTag=`、`#EndTag=` | 标签两侧的字符，例如 HTML 的 `<` 和 `>` |
| `#CommentBegin=`、`#CommentEnd=` | 注释两侧的标记，例如 C++ 的 `/*` 和 `*/` |
| `#LineComment1=`、`#LineComment2=` | 开始注释的标记（注释一直到行尾），例如 C++ 的 `//` |
| `#SingleQuote=`、`#DoubleQuote=` | `on` 表示以彩色显示单引号或双引号中的字符串，否则为 `off` |
| `#ContinueQuote=` | `on` 表示字符串可以延续到下一行，否则为 `off` |
| `#Escape=` | 使引号可以成为字符串一部分的字符，例如 `\` |
| `#ScriptBegin=`、`#ScriptEnd=` | 脚本两侧的标记，例如 PHP 的 `<?` 和 `?>` |
| `#SpecialSyntax=` | `HTML` 用于包含脚本标签的网页，`HTML-Embedded` 用于 PHP 和 JSP，`Markdown` 用于 Markdown，否则为 `off` |
| `#HighlightBraces=` | `on` 表示高亮匹配的括号，否则为 `off` |

这些选项与 [**高亮 (2)** 页面](../../dlg/properties/highlight2/index)上的选项相同。

## 关键字

每个关键字各占一行。`#Keyword` 行设置其下方所有关键字的选项。

```text
#Keyword color=1,word=on
if
else
#Keyword color=2,word=on,case=on
String
```

| 选项 | 值 |
| --- | --- |
| `color` | 颜色的编号。要查看颜色，请打开属性的 [**显示** 页面](../../dlg/properties/display/index)，然后在列表中找到 **高亮(1)** 及其后面的项目。 |
| `word` | `on` 表示只高亮整个单词 |
| `case` | `on` 表示区分大写和小写 |
| `rightall` | `on` 表示同时高亮关键字右侧的文本 |
| `rightall2` | 与 `rightall` 相同，但颜色会延续到窗口边缘 |
| `insidetag` | `on` 表示只在标签内高亮关键字 |
| `regexp` | `on` 表示关键字是[正则表达式](../search/search_regexp) |

如果关键字包含 `#`、`;` 或 `^`，请在该字符前输入 `^`。

## 另请参阅

- [高亮指定的单词](usage_hilite)
- [创建新配置](config_new)
