# 查找上一个警告/Unicode 字符命令

## 摘要

查找上一个无法转换为要保存的编码的警告或 Unicode 字符。

## 说明

通过选取字符，查找上一个无法转换为要保存的编码的 Unicode 字符。如果不能被转换的 Unicode 字符没有高亮，这个命令会高亮该字符。高亮的颜色可以在当前配置属性对话框中 [**显示** 页面](../../dlg/properties/display/index) 上的 **指定部分** 列表框下的 **高亮（8)** 设定。

要用来保存文件的编码有下面的几个条件决定:
要用来保存文件的编码有下面的几个条件决定:

如果有这样的提示消息 "该文档包含 Unicode 格式的字符。如果您使用选定的编码保存该文档，那么该文档中的部分字符将会丢失。要保留 Unicode 信息，请点击“取消”，选择“另存为”，然后在编码下拉列表中选择一个 Unicode 选项。要继续吗？" 出现，文件将会用你指定的编码保存当你保存文件的时候。

在你选择 [**取消 Unicode 高亮** 命令](erase_unicode_hilite) 之后，用来保存文件的编码就是状态栏中显示的编码。

## 运行方法

- 默认菜单: **搜索** \> **查找上一个警告/Unicode 字符**
- [所有命令](../tools/all_commands): **搜索** \> **Unicode** \> **查找上一个警告/Unicode 字符**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: SHIFT+F9

## 插件命令ID

```
EEID_FIND_PREV_UNICODE (4376)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4376);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4376
```
