# Editor\_Numbering

在光标位置或垂直选区处，插入编号。你能直接用该内联函数或明确地发送 [EE\_NUMBERING](../message/ee_numbering) 消息。

```cpp
HRESULT Editor_Numbering( HWND hwnd, LPCWSTR pszFirst, LPCWSTR pszInc, INT64 nMaxLines, UINT nFlags );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszFirst`

指定要在第一行插入的初始值或字符。该值必须采用 `nFlags` 指定的进制形式。该值的前后可以有文本，这些文本会插入到每一行中，例如十进制形式的 `Item 01:`。如果该值以 0 开头，则会添加零以保持位数。此值不能为 NULL。

`pszInc`

指定十进制形式的增量。这是第一行和第二行之间的值的变化。此值不能为 NULL。

`nMaxLines`

指定要插入的行数。此值必须大于 0。如果存在垂直选区或多个选区，编号会插入到所选行中，除上述要求外不使用此值。

`nFlags`

你可以指定以下值的组合。

| 值 | 含义 |
| --- | --- |
| NUM\_FLAG\_CAPITAL\_LETTERS | 以大写字母插入十六进制值。 |
| NUM\_FLAG\_SKIP\_EMPTY\_LINES | 在空行后继续编号，而不会在垂直选择模式或多选区模式期间对空行进行编号。 |
| NUM\_FLAG\_RESTART\_NUM\_EMPTY | 在垂直选择模式或多选区模式下，编号在空行后将从第一个值重新开始。 |
| NUM\_FLAG\_RESTART\_NUM\_DISCONTINUOUS | 在多选区模式下，编号将在不连续的行处从第一个值重新开始。 |
| NUM\_FLAG\_DECIMAL | 以十进制形式插入数字。 |
| NUM\_FLAG\_HEXADECIMAL | 以十六进制形式插入数字。 |
| NUM\_FLAG\_OCTAL | 以八进制形式插入数字。 |
| NUM\_FLAG\_BINARY | 以二进制形式插入数字。 |
| NUM\_FLAG\_OTHER | 插入字符而不是数字。从 `pszFirst` 参数中指定的字符开始，此选项按照 `pszInc` 参数中指定的 Unicode 值的增量插入连续字符。每行只能插入一个字符。 |

只能指定 NUM\_FLAG\_DECIMAL、NUM\_FLAG\_HEXADECIMAL、NUM\_FLAG\_OCTAL、NUM\_FLAG\_BINARY 和 NUM\_FLAG\_OTHER 中的一个。

## 返回值

返回值是 HRESULT：如果消息成功，则为 S\_OK (0)；如果失败，则为错误值。

## 示例

下面的示例在光标处插入从 `001` 到 `010` 的十个编号，每行一个。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Numbering( hwndView, L"001", L"1", 10, NUM_FLAG_DECIMAL );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 19.1 或之后的版本。
