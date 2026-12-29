# EE\_OUTPUT\_DIR

为输出栏设置当前目录。你能明确地发送该消息或用 [Editor\_OutputDir](../macro/editor_outputdir) 内联函数。

```cpp
EE_OUTPUT_DIR
wParam = 0;
lParam = (LPARAM) (LPCWSTR) szCurrDir;
```

## 参数

`szCurrDir`

指定当前目录。如果文本包含只能从当前目录跳转的相对路径，则需要该信息。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
