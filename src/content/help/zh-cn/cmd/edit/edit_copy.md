# 复制命令

## 摘要

复制所选内容或当前行到剪贴板。

## 说明

复制所选的文本到剪贴板。如果没有选择文本，这个命令会复制当前行。在这个指令之后，你可以通过把光标移动到另一个地方并且运行 [**粘贴** 指令](edit_paste) 来放置选取内容。

## 运行方法

- 默认菜单: **编辑** \> **复制**
- [所有命令](../tools/all_commands): **编辑** \> **复制** \> **复制**
- 工具栏: ![复制按钮](../../images/copy.webp)
- 状态栏: 无
- 默认快捷键: CTRL+C 或 CTRL+INSERT
- 默认快捷键 (Mac): ⌘C

## 插件命令ID

```
EEID_EDIT_COPY (4127)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Copy(eeCopyUnicode);
```

### \[VBScript\]

```vbscript
document.selection.Copy eeCopyUnicode
```
