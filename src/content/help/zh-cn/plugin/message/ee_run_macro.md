# EE\_RUN\_MACRO

运行一个宏。你能明确地发送该消息或用 [Editor\_RunMacro](../macro/editor_runmacro)
内联函数。

```cpp
EE_RUN_MACRO
wParam = 0;
lParam = (LPARAM) (RUN_MACRO_INFO*) pRMI;
```

## 参数

`pRMI`

指针指向 [RUN\_MACRO\_INFO](../structure/run_macro_info) 结构。

## 返回值

返回值是下列值之一。

| 值 | 含义 |
| --- | --- |
| S\_OK | 宏已运行。如果宏中发生错误，EmEditor 会在对话框中显示该错误，返回值也是 S\_OK。 |
| S\_ASYNC | 宏已启动，但尚未结束。只有在未指定 MACRO\_SYNC\_ONLY 时才会返回此值。 |
| S\_EDIT\_TEMP | 发生了宏错误，并且用户在对话框中单击了 **编辑**，但源代码不在文本文件中。调用方应当打开源文件，并按照 ptErrorPos 参数提供的信息设置光标位置。 |
| E\_FAIL 或其他负值 | 无法运行宏。 |

如果未指定 MACRO\_SYNC\_ONLY，函数可能会在宏结束之前返回。此时，不会返回错误位置和输出字符串。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
