# EE\_INSERT\_STRINGA

把一个 ANSI 字符串插入到当前光标位置处。你能明确地发送该消息或用
[Editor\_InsertStringA](../macro/editor_insertstringa)， [Editor\_InsertA](../macro/editor_inserta)，或
[Editor\_OverwriteA](../macro/editor_overwritea) 内联函数。

```cpp
EE_INSERT_STRINGA
wParam = nInsertType;
lParam = (LPARAM) (LPCSTR) szString;
```

## 参数

`nInsertType`

指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| OVERWRITE\_PER\_PROP | 插入或改写取决于当前“插入/改写”状态。 |
| OVERWRITE\_INSERT | 总是插入，不改写已存在的字符串。 |
| OVERWRITE\_OVERWRITE | 改写光标后面与字符串字符数相同的字符，最多到行尾。如果选择了文本，则先删除所选文本，然后改写其后面的字符。垂直选区和多个选区只会被替换。 |
| KEEP\_SOURCE\_RETURN\_TYPE | 保持在 szString 指定的换行方式（仅 CR，仅 LF，或 CR 和 LF）。 |
| KEEP\_DEST\_RETURN\_TYPE | 保持目标的换行方式（仅 CR，仅 LF，或 CR 和 LF）。 |

`szString`

指定要被插入的字符串。该字符串会用与文档编码对应的 ANSI 代码页转换为 Unicode。如果编码是 Unicode（包括 UTF-8），或者处于快速查看模式，则使用系统 ANSI 代码页。

## 返回值

返回值为 S\_OK，即使文档是只读的并且没有插入任何内容也是如此。在快速查看模式下，如果未启用编辑，返回值为 E\_NOTIMPL；如果无法插入字符串，返回值为其他错误值。

## 支持版本

KEEP\_SOURCE\_RETURN\_TYPE 和 KEEP\_DEST\_RETURN\_TYPE 标志都在 EmEditor 7.00 或之后的版本上支持。
