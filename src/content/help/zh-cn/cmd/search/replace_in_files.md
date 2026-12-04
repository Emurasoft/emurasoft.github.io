# 在文件中替换命令

## 摘要

替换多个文件中的文本。

## 说明

替换多个文件中的文本。这个命令将显示
[**在文件中替换** 对话框](../../dlg/replace_in_files/index)。
指定一个要查找的字符串，一个替换的字符串，文件类型，一个要搜索的文件夹，还有其他参数会开始在多个文件中替换字符串。如果
**保存修改的文件为打开状态** 复选框已被勾选，文件中的更改将不会马上发生，但是所有已经替换的文件将会保持打开，这样，每一个文件中的变更可以被撤消，通过“撤消”命令。

## 运行方法

- 默认菜单: **搜索** \> **在文件中替换**
- [所有命令](../tools/all_commands): **搜索** \> **在文件中查找/替换** \> **在文件中替换**
- 工具栏: ![在文件中替换按钮](../../images/replaceinfiles.webp)
- 状态栏: 无
- 默认快捷键: CTRL+SHIFT+H

## 插件命令ID

```
EEID_REPLACE_IN_FILES (4362)
```

## 宏

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4362);
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4362
```
