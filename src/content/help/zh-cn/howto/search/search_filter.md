# 只显示所需的行（筛选）

在 **筛选** 工具栏中输入字符串，EmEditor 就会只显示包含该字符串的行。其他行只是被隐藏，并没有被删除。

筛选功能需要 EmEditor Professional。

![只显示 Country 列中包含 Germany 的行的 CSV 文件](../../images/howto_filter.webp)

## 筛选文档

1. 在 **搜索** 菜单上选择 [**筛选**](../../cmd/search/focus_filter_bar)，或按 **Ctrl+Shift+D**（Mac 上为 **⇧⌘D**）。
2. 在 **筛选** 框中输入字符串。结果会随着输入而变化。在快速查看模式下，请按 **Enter** 键开始筛选。
3. 在 CSV 模式下，你可以在筛选框旁边的列表中选择一列，只搜索该列。

要返回文档，请按 **Esc** 键。筛选会继续生效。

要重新显示所有行，请点击 **筛选** 工具栏上的 ![中止](../../images/abort.webp) [**中止**](../../cmd/search/filterbar_abort)。

## 按文档中的单词筛选

选择一个单词，右键点击它，然后选择以下命令之一：

- [**筛选**](../../cmd/edit/filter_word) 只显示包含该单词的行。
- [**筛选除外**](../../cmd/edit/filter_out_word) 隐藏包含该单词的行。
- [**在列中筛选**](../../cmd/edit/filter_column) 和 [**在列中筛选除外**](../../cmd/edit/filter_out_column) 只在 CSV 文档的当前列中执行同样的操作。

要向当前筛选添加条件，请在选择命令时按住 **Shift** 键。

## 更改匹配方式

使用 **筛选** 工具栏上的以下按钮：

| 按钮 | 作用 |
| --- | --- |
| ![使用正则表达式](../../images/find_reg_exp.webp) [**使用正则表达式**](../../cmd/search/filterbar_reg_exp) | 搜索[正则表达式](search_regexp)。 |
| ![使用数字范围](../../images/use_number_range.webp) [**使用数字范围**](../../cmd/search/filterbar_number_range) | 搜索[数字、日期或时间的范围](number_range_syntax)。例如，`[1000,]` 匹配 1,000 或更大的数字。 |
| ![模糊匹配](../../images/fuzzy.webp) [**模糊匹配**](../../cmd/search/filterbar_fuzzy) | 也匹配略有不同的字符串。 |
| ![匹配大小写](../../images/find_case.webp) [**匹配大小写**](../../cmd/search/filterbar_case) | 区分大写和小写字母。 |
| ![匹配整个字符串](../../images/filterbar_whole_string.webp) [**匹配整个字符串**](../../cmd/search/filterbar_whole_string) | 仅当整行或所选列的整个单元格与字符串相同时才匹配。 |
| ![反向](../../images/filterbar_negative.webp) [**反向**](../../cmd/search/filterbar_negative) | 隐藏匹配的行，而不是显示它们。 |
| ![仅书签行](../../images/bookmarked_lines_only.webp) [**仅书签行**](../../cmd/search/filterbar_bookmarked_only) | 只显示有书签的行。 |

## 显示匹配行的前后内容

在 **筛选** 工具栏的右端，选择在每个匹配行的上方和下方额外显示的行数。这对日志文件很有用，因为错误的原因往往就在它前面的几行中。

## 组合多个条件

1. 点击 **筛选** 工具栏上的 ![高级筛选](../../images/filterbar_advanced.webp) [**高级筛选**](../../cmd/search/filterbar_advanced)。
2. 点击 **添加**，输入字符串，然后选择列和选项。对每个条件重复此操作。
3. 要显示匹配此条件或匹配前面条件的行，请勾选 **对前一个条件用逻辑或运算(OR)**。否则，只显示同时匹配两者的行。
4. 点击 **筛选**。

条件会从上到下依次组合。有关所有选项，请参阅 [**高级筛选** 对话框](../../dlg/advanced_filter/index)。

例如，以下条件会显示来自日本或德国、金额为 1,000 或更多的订单：

| 查找 | 列 | 选项 |
| --- | --- | --- |
| `Japan` | Country | |
| `Germany` | Country | **对前一个条件用逻辑或运算(OR)** |
| `[1000,]` | Total | **数字范围** |

要用很长的字符串列表进行筛选，请将这些字符串保存为文本文件，每行一个字符串，然后将该文件从文件资源管理器拖到对话框的列表中。

## 使用筛选出的行

- 要将筛选出的行复制到新文档，请点击 **筛选** 工具栏上的 ![全部提取](../../images/extract_all.webp) **全部提取**，然后选择 [**提取所有行**](../../cmd/search/filterbar_extract)。要只复制匹配的字符串，请选择 [**提取匹配字符串**](../../cmd/search/filterbar_extract_matches)。
- 要为筛选出的行设置书签，请点击 ![全部设为书签](../../images/bookmark_all.webp) [**全部设为书签**](../../cmd/search/filterbar_bookmark)。取消筛选后，书签仍会保留。
- 要只更改筛选出的行，请使用 [**全部替换**](search_replace)，或直接编辑这些行。默认情况下，会阻止添加、删除或合并行的更改，以免误改隐藏的行。要允许这些更改，请关闭 ![阻止更改多行](../../images/blockmultilinechanges.webp) [**阻止更改多行**](../../cmd/search/filterbar_limit)。

## 提示

- 在快速查看模式下，你可以筛选超大文件，但在应用筛选时无法编辑文档。
- 要显示或隐藏 **筛选** 工具栏，请选择 **查看** \> **工具栏** \> [**筛选**](../../cmd/view/show_filter_bar)。

## 另请参阅

- [**搜索** 命令](../../cmd/search/index)
- [查找一个文本字符串](search_find)
- [查看和编辑 CSV 文件](../edit/edit_csv)
- [将所有匹配项复制到新文档](search_extract)
- [查找指定范围内的数字或日期](search_number)
