# EE\_GET\_SEL\_TYPE

获得选区状态的类型。你能明确地发送该消息或用 [Editor\_GetSelType](../macro/editor_getseltype) 内联函数或 [Editor\_GetSelTypeEx](../macro/editor_getseltypeex) 内联函数。

```cpp
EE_GET_SEL_TYPE
wParam = (WPARAM) (BOOL) bNeedAlways;
lParam = (LPARAM)0;
```

## 参数

`bNeedAlways`

如果参数是 TRUE，即使没有选择任何内容，EE\_GET\_SEL\_TYPE 也会返回选区状态的类型。如果参数是 FALSE，没有选择任何内容时，EE\_GET\_SEL\_TYPE 会返回 SEL\_TYPE\_NONE。如果此参数为 TRUE，则不会返回 SEL\_TYPE\_NONE；没有选择任何内容时，类型通常是 SEL\_TYPE\_CHAR。要了解是否选择了文本，请检查 SEL\_TYPE\_SELECTED。

## 返回值

返回一个下列值的组合。SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，和 SEL\_TYPE\_BOX 不能被组合。SEL\_TYPE\_KEYBOARD，SEL\_TYPE\_KEEP，SEL\_TYPE\_MULTI 和 SEL\_TYPE\_SELECTED 能与其他值组合。用 `(nSelType & SEL_TYPE_MASK)` 可以检索不含这些值的类型。如果 bNeedAlways 是 TRUE，并且选择了文本，则返回与 SEL\_TYPE\_SELECTED 进行逻辑或运算的值。如果 bNeedAlways 是 FALSE，不会使用 SEL\_TYPE\_SELECTED。

在单元格选择模式下，如果没有正在编辑的单元格，则不会报告所选单元格：类型与没有选择任何内容时相同。要检索所选单元格，请使用带有 POS\_CELL\_LOGICAL 的 [Editor\_GetSelStart](../macro/editor_getselstart) 和 [Editor\_GetSelEnd](../macro/editor_getselend)。

| 值 | 含义 |
| --- | --- |
| SEL\_TYPE\_NONE | 没有选择任何内容。 |
| SEL\_TYPE\_CHAR | 字符被选择。 |
| SEL\_TYPE\_LINE | 行被选择。 |
| SEL\_TYPE\_BOX | 存在垂直选区。 |
| SEL\_TYPE\_KEYBOARD | 用键盘选择。 |
| SEL\_TYPE\_KEEP | 移动光标时保持选区。 |
| SEL\_TYPE\_MULTI | 存在多个选区。 |
| SEL\_TYPE\_SELECTED | 已选择 (当 bNeedAlways = TRUE)。 |

## 支持版本

支持 EmEditor 3.00 或之后的版本。然而，bNeedAlways 支持 EmEditor 5.00 或之后的版本。在 5.00 之前的版本中，bNeedAlways 被假定为 FALSE。
