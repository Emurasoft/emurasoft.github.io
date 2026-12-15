# Editor\_OutputString

追加一个字符串到输出栏中。你能直接用该内联函数或明确地发送 [EE\_OUTPUT\_STRING](../message/ee_output_string) 消息。

```cpp
BOOL Editor_OutputString( HWND hwnd, LPCWSTR pszString, UINT flags );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszString`

指定要被追加的字符串。

`flags`

指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | 打开输出栏。 |
| FLAG\_CLOSE\_OUTPUT | 关闭输出栏。 |
| FLAG\_FOCUS\_OUTPUT | 把键盘焦点设置到输出栏上。 |
| FLAG\_CLEAR\_OUTPUT | 清除输出栏中的内容。 |
| FLAG\_GREP\_OUTPUT | 将输出栏的内容视为在文件中查找的结果，这样双击一行就会跳转到该文件和行，并且不对行进行换行。清除输出栏时会重置该设置。 |

## 返回值

如果消息成功，返回值为非零值。如果消息不成功，返回值为零。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
