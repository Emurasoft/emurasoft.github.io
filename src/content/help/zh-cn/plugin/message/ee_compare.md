# EE\_COMPARE

比较两个文档。你能明确地发送该消息或用 [Editor\_Compare](../macro/editor_compare) 内联函数。

```cpp
EE_COMPARE
wParam = (WPARAM) (COMPARE_INFO*) pCompareInfo;
lParam = 0;
```

## 参数

`pCompareInfo`

指针指向 [COMPARE\_INFO](../structure/compare_info) 结构。

## 返回值

返回值可以是以下值之一。 如果发生错误，返回值为负值。

| 值 | 含义 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 找不到第一个文档。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 找不到第二个文档。 |
| E\_FAIL | 未指定的错误。 |
| E\_NOT\_MDI | 必须启用标签页。 |
| E\_ABORT | 被用户中止。 |
| E\_INVALIDARG | 标志的组合无效。 |
| S\_OK | 比较已被重置 (COMPARE\_RESET)，或者显示了文档但未进行比较（COMPARE\_SYNC\_SCROLL\_ONLY 或 COMPARE\_SPLIT\_VIEW\_ONLY）。 |
| S\_DIFF | 两个文档不相同。 |
| E\_DIFF | 两个文档不相同。如果指定了 COMPARE\_QUICK 并且行数不同，则返回此负值而不是 S\_DIFF。 |
| S\_MATCHED | 两个文档相同。 |
| S\_MATCHED\_IGNORED | 除了被忽略的地方外，两个文档是相同的。 |

## 支持版本

支持 EmEditor Professional v17.7 或之后的版本。
