# EE\_INSERT\_STRINGW

把一个 Unicode 字符串插入到当前光标位置处。你能明确地发送该消息或用
[Editor\_InsertStringW 内联函数](../macro/editor_insertstringw)， [Editor\_InsertW 内联函数](../macro/editor_insertw)，或
[Editor\_OverwriteW](../macro/editor_overwritew) 内联函数。

```cpp
EE_INSERT_STRINGW
wParam = nInsertType;
lParam = (LPARAM) (LPCWSTR) szString;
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
| INSERT\_STRING\_BSTR | `szString` 是 BSTR。其长度由 `SysStringLen` 获取，因此字符串可以包含空字符。支持 Version 23.1 或之后的版本。 |

`szString`

指定要被插入的字符串。

## 返回值

返回值为 S\_OK，即使文档是只读的并且没有插入任何内容也是如此。在快速查看模式下，如果未启用编辑，返回值为 E\_NOTIMPL；如果无法插入字符串，返回值为其他错误值。如果指定了 INSERT\_STRING\_BSTR，并且在文档未以二进制编码打开时字符串包含空字符，则不插入任何内容，返回值为 E\_NULL\_FOUND。

## 支持版本

KEEP\_SOURCE\_RETURN\_TYPE 和 KEEP\_DEST\_RETURN\_TYPE 标志都在 EmEditor 7.00 或之后的版本上支持。
