# EE\_SET\_SEL\_TYPE

设置选区状态的类型。你能明确地发送该消息或用 [Editor\_SetSelType](../macro/editor_setseltype) 内联函数或 [Editor\_SetSelTypeEx](../macro/editor_setseltypeex) 内联函数。

```cpp
EE_SET_SEL_TYPE
wParam = (WPARAM) (BOOL) bNeedAlways;
lParam = (LPARAM) nSelType;
```

## 参数

`bNeedAlways`

只有当 `nSelType` 是 SEL\_TYPE\_NONE 时，此参数才有效。如果为 FALSE，则取消选择。如果为 TRUE，则只重置选择模式，所选文本仍保持选择状态。

`nSelType`

你能指定一个下列值的组合。然而，SEL\_TYPE\_NONE，SEL\_TYPE\_CHAR，SEL\_TYPE\_LINE，SEL\_TYPE\_BOX 不能相互组合。其中每个值都可以与 SEL\_TYPE\_KEYBOARD 或 SEL\_TYPE\_KEEP 组合使用。

| 值 | 含义 |
| --- | --- |
| SEL\_TYPE\_NONE | 没有选择。请参阅 `bNeedAlways`。 |
| SEL\_TYPE\_CHAR | 流选择模式。 |
| SEL\_TYPE\_LINE | 行选择模式。 |
| SEL\_TYPE\_BOX | 垂直选择模式。 |
| SEL\_TYPE\_KEYBOARD | 指定键盘选择模式。这个值能与另一个值进行组合。 |
| SEL\_TYPE\_KEEP | 在光标键移动光标时保留选区，而选区不随光标移动，就像再次选择 **选择字符** 或 **选择行** 时一样。该值仅在启用多重选择时有效，如果同时指定了 SEL\_TYPE\_KEYBOARD，则忽略该值。 |

## 返回值

不使用。

## 支持版本

支持 EmEditor 3.00 或之后的版本。然而，bNeedAlways 支持 EmEditor 5.00 或之后的版本。在前几个版本中，bNeedAlways 被假定为 FALSE。
