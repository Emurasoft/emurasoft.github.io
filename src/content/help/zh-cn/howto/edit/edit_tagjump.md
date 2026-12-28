# 跳转到另一个文件中的行

如果某一行包含文件名和行号，EmEditor 可以打开该文件并转到这一行。这对编译器的错误消息和[在文件中查找](../search/search_grep)的结果很有用。

1. 将光标移到该行。
2. 在 **编辑** 菜单上选择 [**跳转至标签**](../../cmd/edit/tag_jump)，或按 **F10**（Mac 上为 **⌃⌘J**）。

EmEditor 可以识别以下格式：

```text
C:\Test\sample.txt(12):
C:\Test\sample.txt(12:5):
C:\Test\sample.txt:12:5: message
```

第二个数字是列号。

在“在文件中查找”的结果和输出栏中，你也可以双击该行。

## 另请参阅

- [在多个文件中查找字符串](../search/search_grep)
- [使用外部工具](../customize/tools_external)
