# 在大写和小写之间转换

1. 选择文本。
2. 在 **转换** 菜单上，选择以下命令之一。

| 命令 | Windows | Mac | 示例 |
| --- | --- | --- | --- |
| [**大写**](../../cmd/convert/make_upper) | **Ctrl+Shift+U** | **⇧⌘U** | NEW YORK CITY |
| [**小写**](../../cmd/convert/make_lower) | **Ctrl+U** | **⌘U** | new york city |
| [**首字母大写**](../../cmd/convert/capitalize) | | | New York City |

## 只转换某些单词

使用正则表达式进行[替换](../search/search_replace)。在 **替换为** 中，`\U` 表示从此处开始转换为大写，`\L` 表示从此处开始转换为小写。请参阅[正则表达式搜索示例](../search/search_reg_exp_ex)。

## 另请参阅

- [在全角和半角字符之间转换](edit_width)
