# 错误代码

许多函数返回 HRESULT 值。负值表示错误。请使用宏 `SUCCEEDED( hr )` 和 `FAILED( hr )` 进行检查。除了 E\_FAIL、E\_INVALIDARG 和 E\_ABORT 等常见的 Windows 值之外，`plugin.h` 还定义了以下值。对于其中的大多数值，表中列出的是 EmEditor 显示的消息。 {{win}}

| 常数 | 值 | 含义 |
| --- | --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 0xa0000001 | 第一个文档未打开。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 0xa0000002 | 第二个文档未打开。 |
| E\_COLUMN\_1\_NOT\_FOUND | 0xa0000003 | 找不到第一列。 |
| E\_COLUMN\_2\_NOT\_FOUND | 0xa0000004 | 找不到第二列。 |
| E\_SELECT\_SYNTAX | 0xa0000005 | Select 字符串中有语法错误。 |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 0xa0000006 | 在选择的字符串中找不到指定的文档。 |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 0xa0000007 | 在选择的字符串中找不到指定的列。 |
| E\_DIFFERENT\_CSV\_MODE | 0xa0000008 | 两个文档的 CSV 模式不同。 |
| E\_NOT\_MDI | 0xa0000009 | 必须启用标签页或为该工具选择其他的输出方式。 |
| E\_WRITE\_TEMP\_FILE | 0xa000000a | 临时文件写入错误。 |
| E\_BASE64\_LENGTH | 0xa000000b | 输入字符串长度必须是 4 的倍数。 |
| E\_BASE64\_BINARY | 0xa000000c | 编码文本包含一个 NULL 字符。它会被保存为一个二进制文件。 |
| E\_ABORT\_NEED\_UNDO | 0xa0000010 | 操作已取消，应撤消已进行的更改。 |
| E\_CANNOT\_FIND\_PLUGIN | 0xa0000011 | 找不到插件。 |
| E\_NO\_SELECTION | 0xa0000012 | 要对选定区域进行操作，请先选择文本。 |
| E\_CELL\_INCLUDES\_DELIMITER | 0xa0000013 | 在文档中的单元格内找到一个分隔符。 |
| E\_INCONSISTENT\_NUM\_OF\_CELLS | 0xa0000014 | 要插入的单元格数量大于文档中现有行数。 |
| E\_FILTER\_NOT\_SUPPORTED | 0xa0000018 | 此命令不支持被筛选的文档。 |
| E\_SEL\_CONTAINS\_READONLY | 0xa0000019 | 选区包含只读标题，或已启用仅编辑选定区域模式。 |
| E\_EMPTY\_MULTI\_SEL | 0xa0000020 | 所有多重选区都是空的。 |
| E\_FAILED\_TO\_OPEN | 0xa0000021 | 无法打开。 |
| E\_MULTI\_BYTE\_TO\_WIDE\_CHAR | 0xa0000022 | 将多字节字符串转换为 UTF-16 字符串时出错。 |
| E\_WIDE\_CHAR\_TO\_MULTI\_BYTE | 0xa0000023 | 将 UTF-16 字符串转换为多字节字符串时出错。 |
| E\_FAILED\_TO\_MAP\_VIEW | 0xa0000024 | MapViewOfFile 函数返回错误。 |
| E\_GREP\_LARGER\_THAN\_2G | 0xa0000025 | 超出允许在文件中替换的最大大小 2 GB。请尝试“保持修改的文件为打开状态”选项。 |
| E\_BACKUP\_COPY | 0xa0000026 | 无法创建备份副本。 |
| E\_TOO\_MANY\_FILES | 0xa0000030 | 文件过多。 |
| E\_INSERT\_COLUMN\_REQUIREMENT | 0xa0000038 | 要提取和插入新列，必须激活 CSV 文档，并且必须选择一个或多个列。除非使用正则表达式或数字范围，否则替换为字符串必须为空。 |
| E\_WRONG\_NUM\_FORMAT | 0xa0000039 | 检测到数字/IP 地址范围的格式不正确。 |
| E\_REGEX\_UNKNOWN | 0xa0000040 | 在正则表达式引擎中存在一个未知错误。 |
| E\_NOT\_SUPPORTED\_SEARCH | 0xa0000041 | 此操作不支持包括换行符的搜索字符串或模糊匹配。 |
| E\_NOT\_KEEP\_OPEN | 0xa0000042 | 请启用“保持修改的文件为打开状态”选项以继续。 |
| E\_EMPTY\_FIND | 0xa0000043 | 要查找的字符串为空。 |
| E\_INCONSISTENT\_COLUMNS | 0xa0000044 | 检测到列的数量不一致。 |
| E\_V8\_CASE\_INSENSITIVE | 0xa0000045 | V8 JavaScript 在处理所有属性和方法时会区分大小写，但此宏的一部分编写不正确（部分检查）。请使用正确的大小写重写整个宏。 |
| E\_V8\_NESTING\_ERROR | 0xa0000046 | 发生 V8 嵌套错误。 |
| E\_UNFIT\_STRING\_FOUND | 0xa0000047 | 有些字符串超出了列宽。 |
| E\_EMBEDDED\_NEWLINES | 0xa0000048 | 检测到嵌入式换行符。 |
| E\_NULL\_FOUND | 0xa0000050 | 该文件中包含空字符(00H)。 |
| E\_AI\_DISALLOWED | 0xa0000051 | 管理员不允许使用 "fetch" 功能，包括 AI 宏；或者没有安装 ChatAI 插件。 |
| S\_MATCHED | 0x20000001 | 两个文档相同。 |
| S\_MATCHED\_IGNORED | 0x20000002 | 除了设置所忽略的差异之外，两个文档相同。 |
| S\_DIFF | 0x20000003 | 两个文档不同。 |
| S\_BINARY\_FILE | 0x20000004 | 已跳过文件，因为这是一个二进制文件。 |
| S\_SKIPPED\_IGNORED | 0x20000005 | 已跳过文件，因为文件名或文件夹名称与指定字符串相匹配。 |

## 另请参阅

- [如果插件无法正常工作 (教程)](../tutorial/troubleshoot)
- [Editor\_Join](../macro/editor_join)
