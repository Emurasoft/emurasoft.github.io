# 颜色常数

函数 [`Editor_GetColor`](../macro/editor_getcolor) 返回窗口中某个部分的颜色。各部分的编号如下。其名称与配置属性的[“显示”页面](../../dlg/properties/display/index)中的名称相同。 {{win}}

| 常数 | 值 | 部分 |
| --- | --- | --- |
| SMART\_COLOR\_NORMAL | 0 | 常规 |
| SMART\_COLOR\_SEL | 1 | 选定区域 |
| SMART\_COLOR\_CURLINE | 2 | 当前行 |
| SMART\_COLOR\_QUOTE | 3 | 引用行 |
| SMART\_COLOR\_FIND | 4 | 搜索字符串 (1) |
| SMART\_COLOR\_LINK\_URL | 5 | URI |
| SMART\_COLOR\_LINK\_ID | 6 | 邮件地址 |
| SMART\_COLOR\_LINK\_TAG | 7 | 包括“在文件中查找”结果超链接的标签 |
| SMART\_COLOR\_SINGLE\_QUOTES | 8 | 单引号内的字符串 '...' |
| SMART\_COLOR\_DOUBLE\_QUOTES | 9 | 双引号内的字符串 "..." |
| SMART\_COLOR\_COMMENT | 10 | 注释 |
| SMART\_COLOR\_SCRIPT | 11 | 脚本 |
| SMART\_COLOR\_BRACES | 12 | 配对的圆括号/方括号 |
| SMART\_COLOR\_IN\_TAG | 13 | HTML/XML 标签 |
| SMART\_COLOR\_HILITE\_1 | 14 | 高亮(1) |
| SMART\_COLOR\_HILITE\_2 | 15 | 高亮(2) |
| SMART\_COLOR\_HILITE\_3 | 16 | 高亮(3) |
| SMART\_COLOR\_HILITE\_4 | 17 | 高亮(4) |
| SMART\_COLOR\_HILITE\_5 | 18 | 高亮(5) |
| SMART\_COLOR\_HILITE\_6 | 19 | 高亮(6) |
| SMART\_COLOR\_HILITE\_7 | 20 | 高亮(7) |
| SMART\_COLOR\_HILITE\_8 | 21 | 高亮(8) |
| SMART\_COLOR\_HILITE\_9 | 22 | 高亮(9) |
| SMART\_COLOR\_HILITE\_10 | 23 | 高亮(10) |
| SMART\_COLOR\_RETURN | 24 | 换行符、制表符、文件结束标记 |
| SMART\_COLOR\_LINE | 25 | 水平/垂直线 |
| SMART\_COLOR\_PAGE\_LINE | 26 | 分页符/仅编辑选定区域 |
| SMART\_COLOR\_LINE\_NUMBER | 27 | 行号(数字) |
| SMART\_COLOR\_RULER | 28 | 标尺/列标题(数字) |
| SMART\_COLOR\_OUTSIDE | 29 | 超出区域 |
| SMART\_COLOR\_COMPARE\_CHANGE | 30 | 比较 - 变更的行 |
| SMART\_COLOR\_COMPARE\_CHAR | 31 | 比较 - 变更的字符 |
| SMART\_COLOR\_COMPARE\_ADDED | 32 | 比较 - 新增 |
| SMART\_COLOR\_COMPARE\_DELETED | 33 | 比较 - 删除 |
| SMART\_COLOR\_COMPARE\_BLANK | 34 | 比较 - 空白 |
| SMART\_COLOR\_SPELL | 35 | 错误拼写 |
| SMART\_COLOR\_UNICODE | 36 | Unicode 字符 |
| SMART\_COLOR\_VERTICAL\_SEL | 37 | 垂直选择框 |
| SMART\_COLOR\_HEX\_SEL | 38 | 十六进制视图选择框 |
| SMART\_COLOR\_INDENT\_GUIDES | 39 | 缩进参考线 |
| SMART\_COLOR\_HORZ\_GRID | 40 | 水平网格 |
| SMART\_COLOR\_OUTLINE | 41 | 大纲 |
| SMART\_COLOR\_LINE\_NUMBER\_LINES | 42 | 行号(线) |
| SMART\_COLOR\_RULER\_LINES | 43 | 标尺/列标题(线) |
| SMART\_COLOR\_VERTICAL\_SEPARATOR | 44 | 垂直分隔符 |
| SMART\_COLOR\_HTML\_CHAR\_REF | 45 | HTML 字符引用 |
| SMART\_COLOR\_UCN | 46 | 通用字符名称/百分号编码/Base64 |
| SMART\_COLOR\_AUTO\_MARKER | 47 | 自动标记 |
| SMART\_COLOR\_MARKER\_1 | 48 | 标记(1) |
| SMART\_COLOR\_MARKER\_2 | 49 | 标记(2) |
| SMART\_COLOR\_MARKER\_3 | 50 | 标记(3) |
| SMART\_COLOR\_MARKER\_4 | 51 | 标记(4) |
| SMART\_COLOR\_MARKER\_5 | 52 | 标记(5) |
| SMART\_COLOR\_MARKER\_6 | 53 | 标记(6) |
| SMART\_COLOR\_MARKER\_7 | 54 | 标记(7) |
| SMART\_COLOR\_MARKER\_8 | 55 | 标记(8) |
| SMART\_COLOR\_MARKER\_9 | 56 | 标记(9) |
| SMART\_COLOR\_MARKER\_10 | 57 | 标记(10) |
| SMART\_COLOR\_MATCHING\_TAG | 58 | 匹配标签 |
| SMART\_COLOR\_BOOKMARK | 59 | 已添加书签的行 |
| SMART\_COLOR\_USER\_DEFINED\_GUIDES | 60 | 用户自定义参考线 |
| SMART\_COLOR\_INDICATOR\_MODIFIED | 61 | 垂直标记 - 更改过的行 |
| SMART\_COLOR\_INDICATOR\_SAVED | 62 | 垂直标记 - 变更已保存的行 |
| SMART\_COLOR\_INDICATOR\_BOOKMARK | 63 | 垂直标记 - 书签 |
| SMART\_COLOR\_MARKER\_MODIFIED | 64 | 滚动条标记 - 更改过的行 |
| SMART\_COLOR\_MARKER\_SAVED | 65 | 滚动条标记 - 变更已保存的行 |
| SMART\_COLOR\_MARKER\_BOOKMARK | 66 | 滚动条标记 - 书签 |
| SMART\_COLOR\_MARKER\_FOUND | 67 | 滚动条标记 - 已找到 |
| SMART\_COLOR\_MARKER\_CURSOR | 68 | 滚动条标记 - 光标位置 |
| SMART\_COLOR\_MARKER\_COMPARE\_CHANGE | 69 | 滚动条标记 - 比较变更项 |
| SMART\_COLOR\_MARKER\_COMPARE\_ADDED | 70 | 滚动条标记 - 比较新增项 |
| SMART\_COLOR\_MARKER\_COMPARE\_DELETED | 71 | 滚动条标记 - 比较删除项 |
| SMART\_COLOR\_HEADINGS | 72 | 标题 |
| SMART\_COLOR\_SEARCH\_SEL | 73 | 搜索范围 |
| SMART\_COLOR\_FILTER | 74 | 筛选内容 |
| SMART\_COLOR\_LINK\_URL\_VISITED | 75 | URI (已访问) |
| SMART\_COLOR\_LINK\_ID\_VISITED | 76 | 邮件地址 (已访问) |
| SMART\_COLOR\_LINK\_TAG\_VISITED | 77 | “在文件中查找”结果中的超链接 (已访问) |
| SMART\_COLOR\_CELL\_TEXT | 78 | CSV 单元格所选文本 |
| SMART\_COLOR\_CELL\_BORDER | 79 | CSV 单元格选择框 |
| SMART\_COLOR\_FILTER\_SEPARATOR | 80 | 筛选分隔符 |
| SMART\_COLOR\_MINIMAP\_BACKGROUND | 81 | 迷你地图背景 |
| SMART\_COLOR\_MINIMAP\_VIEW | 82 | 迷你地图视图 |
| SMART\_COLOR\_LINK\_IPV4 | 83 | IPv4 地址 |
| SMART\_COLOR\_LINK\_IPV4\_VISITED | 84 | IPv4 地址 (已访问) |
| SMART\_COLOR\_LINK\_IPV6 | 85 | IPv6 地址 |
| SMART\_COLOR\_LINK\_IPV6\_VISITED | 86 | IPv6 地址 (已访问) |
| SMART\_COLOR\_HEX\_COLOR | 87 | 十六进制颜色 - #ff0080 |
| SMART\_COLOR\_RGB\_COLOR | 88 | RGB 颜色 - rgb(255,0,128) |
| SMART\_COLOR\_LINE\_NUMBER\_HOVERED | 89 | 行号 (悬停) |
| SMART\_COLOR\_RULER\_HOVERED | 90 | 标尺/列标题 (悬停) |
| SMART\_COLOR\_LINE\_NUMBER\_SEL | 91 | 行号 (所选的行) |
| SMART\_COLOR\_RULER\_SEL | 92 | 标尺/列标题 (所选的列) |
| SMART\_COLOR\_LINE\_NUMBER\_CURR | 93 | 行号 (选区) |
| SMART\_COLOR\_RULER\_CURR | 94 | 标尺/列标题 (选区) |
| SMART\_COLOR\_OPEN\_FILTER | 95 | 打开并筛选的筛选颜色 |
| SMART\_COLOR\_MULTI\_SELECTION | 96 | 有多选区的行 |
| SMART\_COLOR\_VALIDATOR\_ERROR | 97 | 语法检查错误 |
| SMART\_COLOR\_VALIDATOR\_WARNING | 98 | 语法检查警告 |
| SMART\_COLOR\_VALIDATOR\_MESSAGE | 99 | 语法检查消息 |
| SMART\_COLOR\_EVEN\_LINES | 100 | 偶数行 |
| SMART\_COLOR\_INVALID\_CHAR | 101 | 警告字符 |
| SMART\_COLOR\_FUZZY\_MATCH | 102 | 模糊匹配 |
| SMART\_COLOR\_INDICATOR\_BOOKMARK\_HOVERED | 103 | 垂直标记 - 书签 (悬停) |
| SMART\_COLOR\_UNCONFIRMED | 104 | AI 辅助未确认文本 |

## 另请参阅

- [Editor\_GetColor](../macro/editor_getcolor)
- [GET\_COLOR\_INFO](../structure/get_color_info)
