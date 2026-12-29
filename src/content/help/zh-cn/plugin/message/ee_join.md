# EE\_JOIN

按指定键列，用一个与 JOIN 操作类似的方法合并两个 CSV 文档，并创建一个新文档。你可以明确地发送该消息或用 [Editor\_Join](../macro/editor_join) 内联函数。

```cpp
EE_JOIN
wParam = (WPARAM) (JOIN_INFO*) pJoinInfo;
lParam = 0;
```

## 参数

`pJoinInfo`

指针指向 [JOIN\_INFO](../structure/join_info) 结构。

## 返回值

返回值是新文档的行数。如果发生错误，返回值为负数。如果发生错误，返回值是下列值之一:

| 值 | 含义 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 无法找到第一个文档。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 无法找到第二个文档。 |
| E\_COLUMN\_1\_NOT\_FOUND | 无法找到第一列。 |
| E\_COLUMN\_2\_NOT\_FOUND | 无法找到第二列。 |
| E\_SELECT\_SYNTAX | Select 字符串中有语法错误。 |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 找不到 Select 字符串中指定的文档。 |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 找不到 Select 字符串中指定的列。 |
| E\_DIFFERENT\_CSV\_MODE | 不同的 CSV 模式。 |
| E\_NOT\_MDI | 必须启用标签页。 |
| E\_FILTER\_NOT\_SUPPORTED | 其中一个文档正在应用筛选器。 |
| E\_INVALIDARG | 标志的组合无效。 |
| E\_WRITE\_TEMP\_FILE | 临时文件写入错误。 |
| E\_ABORT | 被用户中止。 |
| E\_FAIL | 未指定的错误。 |

## 版本

支持 EmEditor 14.8 或之后的版本。
